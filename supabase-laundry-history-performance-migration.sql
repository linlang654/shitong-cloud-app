-- Current laundry project (bjlimqtrkdokmjpdcraa).
begin;
create schema if not exists extensions;
create extension if not exists pg_trgm with schema extensions;
set local search_path = pg_catalog, extensions, public;

create or replace function public.laundry_courier_order_search_text(
  order_no text, customer_name text, phone text, school text, campus text, building text, address text
)
returns text
language sql immutable parallel safe
set search_path = ''
as $$
  select lower(concat_ws(' ', order_no, customer_name, phone, school, campus, building, address,
    case
      when school ~ '民族|民大' and campus ~ '贵山|南校区|南区' then '贵山校区'
      when school ~ '民族|民大' and campus ~ '百川|北校区|北区' then '百川校区'
      when school in ('中医', '贵中医', '贵州中医药大学') and campus ~ '大学城医院|医院校区' then '大学城医院校区'
      when school in ('中医', '贵中医', '贵州中医药大学') and campus ~ '花溪|宿舍区' then '花溪校区'
    end));
$$;

create or replace function public.laundry_courier_item_search_text(barcode text, product_name text, spec text)
returns text
language sql immutable parallel safe
set search_path = ''
as $$
  select lower(concat_ws(' ', barcode, product_name, spec));
$$;

create index if not exists laundry_courier_order_search_idx on public.orders using gin
  (public.laundry_courier_order_search_text(order_no, customer_name, phone, school, campus, building, address) gin_trgm_ops);
create index if not exists laundry_courier_item_search_idx on public.order_items using gin
  (public.laundry_courier_item_search_text(barcode, product_name, spec) gin_trgm_ops);
create index if not exists laundry_retry_reason_search_idx on public.pickup_retry_tasks
  using gin (lower(reason) gin_trgm_ops);

revoke all on function public.laundry_courier_order_search_text(text,text,text,text,text,text,text) from public, anon;
revoke all on function public.laundry_courier_item_search_text(text,text,text) from public, anon;
grant execute on function public.laundry_courier_order_search_text(text,text,text,text,text,text,text) to authenticated, service_role;
grant execute on function public.laundry_courier_item_search_text(text,text,text) to authenticated, service_role;

create or replace function public.search_laundry_courier_history(p_term text, p_after uuid)
returns jsonb
language plpgsql stable security invoker
set search_path = ''
as $$
declare
  term text := lower(btrim(coalesce(p_term, '')));
  pattern text;
  result jsonb;
begin
  if auth.uid() is null or coalesce(public.current_user_role(), '') not in ('admin', 'courier') then
    raise exception '只有配送员或管理员可以查询配送历史。' using errcode = '42501';
  end if;
  if term = '' then
    return jsonb_build_object('pickup', '[]'::jsonb, 'retries', '[]'::jsonb, 'returns', '[]'::jsonb, 'next_cursor', null);
  end if;
  pattern := '%' || replace(replace(replace(term, '!', '!!'), '%', '!%'), '_', '!_') || '%';

  with matched as (
    select o.id from public.orders o
    where (p_after is null or o.id > p_after)
      and public.laundry_courier_order_search_text(o.order_no, o.customer_name, o.phone, o.school, o.campus, o.building, o.address)
        like pattern escape '!'
    union
    select i.order_id from public.order_items i
    where (p_after is null or i.order_id > p_after)
      and public.laundry_courier_item_search_text(i.barcode, i.product_name, i.spec) like pattern escape '!'
    union
    select r.order_id from public.pickup_retry_tasks r
    where (p_after is null or r.order_id > p_after) and lower(r.reason) like pattern escape '!'
  ), page as materialized (
    select id from matched order by id limit 40
  ), page_orders as materialized (
    select o.id, jsonb_build_object(
      'id', o.id, 'order_no', o.order_no, 'customer_name', o.customer_name, 'phone', o.phone,
      'school', o.school, 'campus', o.campus, 'building', o.building, 'address', o.address, 'exception_note', o.exception_note
    ) as fields
    from page p join public.orders o on o.id = p.id
  ), page_items as materialized (
    select i.id, i.order_id, i.wash_decision, jsonb_build_object(
      'id', i.id, 'order_id', i.order_id, 'barcode', i.barcode, 'image_links', i.image_links,
      'product_name', i.product_name, 'spec', i.spec, 'item_status', i.item_status, 'item_index', i.item_index
    ) as fields
    from page_orders o join public.order_items i on i.order_id = o.id
  )
  select jsonb_build_object(
    'pickup', coalesce((
      select jsonb_agg(jsonb_build_object(
        'id', t.id, 'status', t.status, 'pickup_date', t.pickup_date, 'updated_at', t.updated_at,
        'orders', o.fields || jsonb_build_object('order_items', coalesce((
          select jsonb_agg(i.fields order by i.id) from page_items i where i.order_id = o.id
        ), '[]'::jsonb))
      ) order by t.id)
      from page_orders o join public.pickup_tasks t on t.order_id = o.id
    ), '[]'::jsonb),
    'retries', coalesce((
      select jsonb_agg(jsonb_build_object(
        'id', t.id, 'status', t.status, 'pickup_date', t.pickup_date, 'updated_at', t.updated_at,
        'reason', t.reason, 'attempt_no', t.attempt_no, 'order_items', i.fields || jsonb_build_object('orders', o.fields)
      ) order by t.id)
      from page_orders o join page_items i on i.order_id = o.id
      join public.pickup_retry_tasks t on t.order_id = o.id and t.item_id = i.id
    ), '[]'::jsonb),
    'returns', coalesce((
      select jsonb_agg(jsonb_build_object(
        'id', t.id, 'status', t.status, 'outbound_date', t.outbound_date, 'updated_at', t.updated_at,
        'delivery_photo_path', t.delivery_photo_path, 'delivery_short_code', t.delivery_short_code, 'delivered_at', t.delivered_at,
        'order_items', i.fields || jsonb_build_object('wash_decision', i.wash_decision, 'orders', o.fields)
      ) order by t.id)
      from page_orders o join page_items i on i.order_id = o.id join public.return_tasks t on t.item_id = i.id
    ), '[]'::jsonb),
    'next_cursor', case when (select count(*) from page) = 40 then (select id from page order by id desc limit 1) end
  ) into result;
  return result;
end;
$$;

revoke all on function public.search_laundry_courier_history(text, uuid) from public, anon, service_role;
grant execute on function public.search_laundry_courier_history(text, uuid) to authenticated;

create index if not exists laundry_factory_report_status_idx on public.exception_tickets (status, id)
  where source = '工厂端' and target_team = 'customer_service';

create or replace function public.read_laundry_factory_exception_counts()
returns jsonb
language plpgsql stable security invoker
set search_path = ''
as $$
declare
  result jsonb;
begin
  if auth.uid() is null or coalesce(public.current_user_role(), '') not in ('admin', 'factory') then
    raise exception '只有工厂员工或管理员可以读取工厂工单。' using errcode = '42501';
  end if;

  select jsonb_build_object(
    'total', count(*),
    'pending', count(*) filter (where t.status in ('待客服', '待客户', '处理中')),
    'work', count(*) filter (
      where t.target_team = 'factory' and t.status in ('待客服', '待客户', '处理中') and t.factory_progress <> 'replied'
    ),
    'reported', count(*) filter (
      where t.target_team <> 'factory' and t.source = '工厂端' and t.status in ('待客服', '待客户', '处理中')
    ),
    'feedback', count(*) filter (where t.target_team <> 'factory' and (
      t.handling_decision in ('wash_approved', 'return_wash', 'rewash', 'other')
      or coalesce(t.customer_reply, '') ~ '[^[:space:]]'
      or coalesce(t.resolution, '') ~ '[^[:space:]]'
      or i.wash_decision in ('return_pending', 'returned', 'return_cancelled')
      or i.item_status = '退洗'
    ))
  ) into result
  from public.exception_tickets t left join public.order_items i on i.id = t.item_id
  where t.source = '工厂端' or t.target_team = 'factory';
  return result;
end;
$$;

revoke all on function public.read_laundry_factory_exception_counts() from public, anon, service_role;
grant execute on function public.read_laundry_factory_exception_counts() to authenticated;

commit;
