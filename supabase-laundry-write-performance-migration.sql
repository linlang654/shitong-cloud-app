begin;

alter table public.factory_scans add column if not exists batch_position integer;
create unique index if not exists factory_scans_batch_position_idx
  on public.factory_scans (batch_key, batch_position)
  where batch_position is not null;

create or replace function public.commit_factory_scan_batch(
  p_batch_key uuid, p_scan_type text, p_entries jsonb
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  actor uuid := auth.uid();
  entry jsonb;
  results jsonb := '[]'::jsonb;
  v_item public.order_items%rowtype;
  prior_scan public.factory_scans%rowtype;
  category public.settlement_catalog%rowtype;
  position_in_batch integer;
  item_barcode text;
  target_status text;
  return_label text;
  block_title text;
  block_message text;
  other_name text;
  other_unit text;
  cost_snapshot numeric(10,2);
  log_note text;
  scan_time timestamptz;
begin
  if actor is null or coalesce(public.current_user_role(), '') not in ('admin', 'factory') then
    raise exception '没有工厂出入库权限' using errcode = '42501';
  end if;
  if p_batch_key is null or coalesce(p_scan_type, '') not in ('factory_in', 'factory_out')
     or jsonb_typeof(p_entries) is distinct from 'array' then
    raise exception '扫码批次参数无效' using errcode = '22023';
  end if;
  if jsonb_array_length(p_entries) not between 1 and 50 then
    raise exception '每次最多提交50个水洗标' using errcode = '22023';
  end if;

  -- Serialize retries for one batch and lock its orders in a consistent order
  -- before item writes trigger order and task rollups.
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(p_batch_key::text, 17251));
  perform o.id
  from public.orders o
  where o.id in (
    select i.order_id
    from jsonb_array_elements(p_entries) e(value)
    join public.order_items i on i.barcode = e.value->>'barcode'
  )
  order by o.id
  for update;

  target_status := case when p_scan_type = 'factory_in' then '已入厂' else '已出库' end;
  for entry in select value from jsonb_array_elements(p_entries) loop
    item_barcode := coalesce(entry->>'barcode', '');
    begin
      if coalesce(entry->>'position', '') !~ '^[1-9][0-9]{0,5}$' then
        raise exception '扫码顺序无效';
      end if;
      position_in_batch := (entry->>'position')::integer;
      select * into prior_scan from public.factory_scans
      where batch_key = p_batch_key and batch_position = position_in_batch;
      if found then
        if prior_scan.operator_id is distinct from actor or prior_scan.scan_type is distinct from p_scan_type
           or prior_scan.barcode is distinct from item_barcode then
          raise exception '批次位置已被另一条扫码记录使用';
        end if;
        results := results || jsonb_build_array(jsonb_build_object(
          'barcode', item_barcode, 'position', position_in_batch, 'state', 'saved'
        ));
        continue;
      end if;

      select * into v_item from public.order_items where barcode = item_barcode for update;
      if not found then raise exception '没有找到这个水洗标'; end if;
      if item_barcode ~ '^pending:[0-9]{6}:' then raise exception '请先由后台生成正式水洗标'; end if;

      return_label := case
        when v_item.wash_decision = 'return_cancelled' then '已退单'
        when v_item.wash_decision = 'returned' then '已退回'
        when v_item.wash_decision = 'return_pending' or v_item.item_status = '退洗' then '退洗'
        else ''
      end;
      block_title := case
        when return_label in ('已退单', '已退回') then return_label
        when return_label = '退洗' and p_scan_type = 'factory_in' then '禁止清洗 · 退洗待送回'
        when return_label = '退洗' and v_item.item_status in ('已出库', '配送中', '已送达') then '退洗件已出库'
      end;
      if block_title is not null then
        block_message := case block_title
          when '已退单' then '该水洗标已退单，无需出入库。请单独放置并核对实物。'
          when '已退回' then '该水洗标已退回，无需重复出入库。'
          when '禁止清洗 · 退洗待送回' then '请放入退洗筐，找到实物后使用出库模式扫码送回。'
          else format('当前状态为“%s”，无需重复出库。', v_item.item_status)
        end;
        results := results || jsonb_build_array(jsonb_build_object(
          'barcode', item_barcode, 'position', position_in_batch, 'state', 'blocked',
          'title', block_title, 'message', block_message, 'reason', v_item.wash_decision_reason,
          'item_name', coalesce(nullif(v_item.spec, ''), v_item.product_name)
        ));
        continue;
      end if;

      if p_scan_type = 'factory_in' then
        if v_item.item_status in ('已入厂', '清洗中') then raise exception '已经入库，无需重复操作'; end if;
        if v_item.item_status not in ('待取件', '待补取', '已取件', '未找到', '异常') then
          raise exception '当前状态为“%”，不能入库', v_item.item_status;
        end if;
        log_note := '工厂批量扫码入库';
        if v_item.item_status <> '已取件' then log_note := log_note || format('（工厂优先：原状态 %s）', v_item.item_status); end if;
      else
        if v_item.wash_decision = 'supplement_pending' then raise exception '该水洗标正在等待客户补差，确认已补差后才能出库'; end if;
        if v_item.item_status = '已出库' then raise exception '已经出库；如需贴纸，请在今日出库清单中勾选'; end if;
        if v_item.item_status not in ('待取件', '待补取', '已取件', '未找到', '异常', '已入厂', '清洗中', '退洗') then
          raise exception '当前状态为“%”，不能出库', v_item.item_status;
        end if;
        log_note := case when return_label = '退洗' then '退洗物品批量扫码出库，生成送回任务' else '工厂批量扫码出库，生成送回任务' end;
        if v_item.item_status not in ('已入厂', '清洗中') then log_note := log_note || format('（工厂优先：原状态 %s）', v_item.item_status); end if;
      end if;

      scan_time := clock_timestamp();
      if return_label <> '退洗' then
        select * into category from public.settlement_catalog
        where key = entry->>'settlement_category' and is_active;
        if not found then raise exception '请选择有效的结算品类'; end if;
        other_name := '';
        other_unit := category.unit;
        cost_snapshot := category.cost_price;
        if coalesce(entry->>'settlement_cost', '') <> '' then
          if entry->>'settlement_cost' !~ '^[0-9]{1,8}(\.[0-9]{1,2})?$' then
            raise exception '代工价无效';
          end if;
          cost_snapshot := (entry->>'settlement_cost')::numeric;
        end if;
        if category.key = 'other' then
          other_name := btrim(coalesce(entry->>'settlement_other_name', ''));
          other_unit := case when entry->>'settlement_other_unit' = '双' then '双' else '件' end;
          if other_name = '' or length(other_name) > 40 or entry->>'settlement_cost' is null then
            raise exception '其他品类必须填写实际名称和代工价';
          end if;
        end if;
        update public.order_items set
          item_status = target_status, updated_at = scan_time,
          settlement_category = category.key, settlement_category_confirmed = true,
          settlement_other_name = other_name, settlement_other_unit = other_unit,
          settlement_cost_snapshot = cost_snapshot, settlement_category_updated_by = actor,
          settlement_category_updated_at = scan_time
        where id = v_item.id;
      else
        update public.order_items set item_status = target_status, updated_at = scan_time where id = v_item.id;
      end if;

      if p_scan_type = 'factory_out' then
        insert into public.return_tasks(item_id, outbound_date, status, exception_note, operator_id, updated_at)
        values (v_item.id, (scan_time at time zone 'Asia/Shanghai')::date, '待送回', '', actor, scan_time)
        on conflict (item_id) do update set outbound_date = excluded.outbound_date,
          status = excluded.status, exception_note = excluded.exception_note,
          operator_id = excluded.operator_id, updated_at = excluded.updated_at;
      end if;
      insert into public.factory_scans(item_id, barcode, scan_type, operator_id, created_at, batch_key, batch_position)
      values (v_item.id, item_barcode, p_scan_type, actor, scan_time, p_batch_key, position_in_batch);
      insert into public.status_logs(order_id, item_id, barcode, status, note, operator_id, created_at)
      values (v_item.order_id, v_item.id, item_barcode, target_status, log_note, actor, scan_time);
      results := results || jsonb_build_array(jsonb_build_object(
        'barcode', item_barcode, 'position', position_in_batch, 'state', 'saved'
      ));
    exception when raise_exception then
      results := results || jsonb_build_array(jsonb_build_object(
        'barcode', item_barcode, 'position', entry->>'position', 'state', 'failed', 'message', sqlerrm
      ));
    end;
  end loop;
  return results;
end;
$$;

revoke all on function public.commit_factory_scan_batch(uuid, text, jsonb) from public, anon;
grant execute on function public.commit_factory_scan_batch(uuid, text, jsonb) to authenticated;

create or replace function public.save_laundry_order_status(
  p_order_id uuid, p_status text, p_expected_updated_at timestamptz
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_order public.orders%rowtype;
  pickup_status text;
begin
  if auth.uid() is null or public.current_user_role() is distinct from 'admin' then
    raise exception '没有后台订单编辑权限' using errcode = '42501';
  end if;
  if coalesce(p_status, '') not in ('待取件', '已取件', '未找到', '已入厂', '已出库', '配送中', '已送达', '异常') then
    raise exception '订单状态无效' using errcode = '22023';
  end if;
  select * into v_order from public.orders where id = p_order_id for update;
  if not found or v_order.order_status in ('已退单', '已完结')
     or v_order.updated_at is distinct from p_expected_updated_at then
    raise exception '订单已变化，请核对最新状态';
  end if;

  update public.order_items set item_status = p_status, updated_at = now() where order_id = p_order_id;
  if not found then
    update public.orders set order_status = p_status, updated_at = now() where id = p_order_id;
  end if;
  pickup_status := case
    when p_status in ('待取件', '未找到') then p_status
    when p_status in ('已取件', '已入厂', '已出库', '配送中', '已送达') then '已取件'
  end;
  if pickup_status is not null then
    update public.pickup_tasks set status = pickup_status, updated_at = now() where order_id = p_order_id;
  end if;
  insert into public.status_logs(order_id, status, note, operator_id)
  values (p_order_id, p_status, '后台手动改状态为：' || p_status, auth.uid());
  select * into v_order from public.orders where id = p_order_id;
  return jsonb_build_object('order_status', v_order.order_status, 'updated_at', v_order.updated_at);
end;
$$;

create or replace function public.save_laundry_pickup_status(
  p_order_id uuid, p_task_id uuid, p_item_id uuid, p_status text, p_note text, p_expected_updated_at timestamptz
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  actor uuid := auth.uid();
  v_time timestamptz := now();
  task_update jsonb;
  item_updates jsonb := '[]'::jsonb;
  previous_update timestamptz;
  item_status_after text;
  order_note text;
begin
  if actor is null or coalesce(public.current_user_role(), '') not in ('admin', 'courier') then
    raise exception '没有取件操作权限' using errcode = '42501';
  end if;
  perform 1 from public.orders where id = p_order_id for update;
  if not found then raise exception '订单不存在'; end if;

  if p_item_id is null then
    if coalesce(p_status, '') not in ('已取件', '未找到', '异常') then
      raise exception '取件状态无效' using errcode = '22023';
    end if;
    select updated_at into previous_update from public.pickup_tasks
    where id = p_task_id and order_id = p_order_id and status in ('待取件', '未找到') for update;
    if not found or previous_update is distinct from p_expected_updated_at then
      raise exception '这项任务已变化，请核对最新状态';
    end if;

    with changed as (
      update public.order_items set item_status = p_status, updated_at = v_time
      where order_id = p_order_id and item_status in ('待取件', '未找到')
      returning id, item_status
    )
    select coalesce(jsonb_agg(to_jsonb(changed)), '[]'::jsonb) into item_updates from changed;

    update public.pickup_tasks set status = p_status, operator_id = actor, updated_at = v_time,
      exception_note = coalesce(p_note, '')
    where id = p_task_id;
    if coalesce(p_note, '') <> '' then
      update public.orders set exception_note = p_note, updated_at = v_time where id = p_order_id;
      order_note := p_note;
    end if;
    task_update := jsonb_build_object('status', p_status, 'operator_id', actor, 'updated_at', v_time,
      'exception_note', coalesce(p_note, ''));
  else
    if coalesce(p_status, '') not in ('已补取', '未找到') then
      raise exception '补取状态无效' using errcode = '22023';
    end if;
    select updated_at into previous_update from public.pickup_retry_tasks
    where id = p_task_id and order_id = p_order_id and item_id = p_item_id
      and status in ('待补取', '未找到') for update;
    if not found or previous_update is distinct from p_expected_updated_at then
      raise exception '这项补取任务已变化，请核对最新状态';
    end if;

    item_status_after := case when p_status = '已补取' then '已取件' else '待补取' end;
    update public.order_items set item_status = item_status_after, updated_at = v_time
    where id = p_item_id and order_id = p_order_id and item_status = '待补取'
      and coalesce(wash_decision, '') <> 'return_cancelled';
    if not found then raise exception '水洗标状态已变化，请核对最新状态'; end if;
    update public.pickup_retry_tasks set status = p_status, operator_id = actor, updated_at = v_time,
      reason = coalesce(nullif(p_note, ''), reason)
    where id = p_task_id;
    task_update := jsonb_build_object('status', p_status, 'operator_id', actor, 'updated_at', v_time);
    if coalesce(p_note, '') <> '' then task_update := task_update || jsonb_build_object('reason', p_note); end if;
    item_updates := jsonb_build_array(jsonb_build_object('id', p_item_id, 'item_status', item_status_after));
  end if;

  insert into public.status_logs(order_id, item_id, barcode, status, note, operator_id)
  values (p_order_id, p_item_id, '', p_status, coalesce(nullif(p_note, ''),
    case when p_item_id is not null then '单个水洗标补取完成' else '' end), actor);
  return jsonb_build_object('task', task_update, 'items', item_updates, 'order_note', order_note);
end;
$$;

create or replace function public.commit_laundry_return_delivery(
  p_order_id uuid, p_task_ids uuid[], p_photo_path text, p_short_code text
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  actor uuid := auth.uid();
  v_time timestamptz := now();
  valid_count integer;
  replay_count integer;
  closed_count integer;
  item_ids uuid[];
begin
  if actor is null or coalesce(public.current_user_role(), '') not in ('admin', 'courier') then
    raise exception '没有送达登记权限' using errcode = '42501';
  end if;
  if coalesce(cardinality(p_task_ids), 0) not between 1 and 200
     or coalesce(p_short_code, '') !~ '^[0-9a-f]{10}$'
     or coalesce(p_photo_path, '') not like p_order_id::text || '/%'
     or p_order_id is null then
    raise exception '送达登记参数无效' using errcode = '22023';
  end if;
  perform 1 from public.orders where id = p_order_id for update;
  if not found then raise exception '订单不存在'; end if;

  perform t.id from public.return_tasks t
  join public.order_items i on i.id = t.item_id
  where i.order_id = p_order_id and t.id = any(p_task_ids)
  order by t.id for update of t, i;
  select count(*), count(*) filter (where t.status = '已送达' and t.delivery_short_code = p_short_code
    and t.delivery_photo_path = p_photo_path and t.operator_id = actor),
    count(*) filter (where t.status in ('已送达', '已取消', '异常')),
    min(t.delivered_at), array_agg(t.item_id)
  into valid_count, replay_count, closed_count, v_time, item_ids
  from public.return_tasks t join public.order_items i on i.id = t.item_id
  where i.order_id = p_order_id and t.id = any(p_task_ids);
  if valid_count <> cardinality(p_task_ids) then
    raise exception '部分送回任务不属于这单，请核对最新任务';
  end if;
  if replay_count = valid_count then return jsonb_build_object('delivered_at', v_time); end if;
  if closed_count > 0 then raise exception '部分送回任务已处理，请核对最新任务'; end if;
  if not exists (
    select 1 from storage.objects
    where bucket_id = 'return-delivery-proof' and name = p_photo_path and owner_id = actor::text
  ) then raise exception '没有找到本账号上传的送达照片'; end if;

  v_time := now();
  update public.order_items set item_status = '已送达', updated_at = v_time,
    wash_decision = case when wash_decision = 'return_pending' then 'returned' else wash_decision end,
    wash_decision_updated_at = case when wash_decision = 'return_pending' then v_time else wash_decision_updated_at end
  where id = any(item_ids);
  update public.return_tasks set status = '已送达', delivery_photo_path = p_photo_path,
    delivery_short_code = p_short_code, delivered_at = v_time, operator_id = actor, updated_at = v_time
  where id = any(p_task_ids);
  insert into public.status_logs(order_id, status, note, operator_id)
  values (p_order_id, '已送达',
    format('配送员整单确认本次送达（%s件）；送达凭证：%s', valid_count, p_short_code), actor);
  return jsonb_build_object('delivered_at', v_time);
end;
$$;

revoke all on function public.save_laundry_order_status(uuid, text, timestamptz) from public, anon;
revoke all on function public.save_laundry_pickup_status(uuid, uuid, uuid, text, text, timestamptz) from public, anon;
revoke all on function public.commit_laundry_return_delivery(uuid, uuid[], text, text) from public, anon;
grant execute on function public.save_laundry_order_status(uuid, text, timestamptz) to authenticated;
grant execute on function public.save_laundry_pickup_status(uuid, uuid, uuid, text, text, timestamptz) to authenticated;
grant execute on function public.commit_laundry_return_delivery(uuid, uuid[], text, text) to authenticated;

commit;
