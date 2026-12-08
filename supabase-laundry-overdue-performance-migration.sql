-- Compact overdue rows for the laundry dashboards in project bjlimqtrkdokmjpdcraa.
begin;
set local lock_timeout = '1s';

create index if not exists laundry_status_logs_stage_order_idx
  on public.status_logs (order_id, item_id, status, created_at desc)
  where status in ('已取件', '已补取', '已入厂', '已出库');
create index if not exists laundry_factory_scans_item_stage_idx
  on public.factory_scans (item_id, scan_type, created_at desc);

create or replace function public.read_laundry_overdue(p_context text)
returns jsonb
language plpgsql stable security invoker
set search_path = ''
as $$
declare
  employee_role text := public.current_user_role();
  checked_at timestamptz := statement_timestamp();
  result jsonb;
begin
  if auth.uid() is null or coalesce(p_context, '') not in ('admin', 'factory', 'courier')
     or coalesce(employee_role, '') not in ('admin', p_context) then
    raise exception '没有此超时清单的权限' using errcode = '42501';
  end if;

  with active as materialized (
    select o.id, o.order_status, coalesce(o.order_time, o.pay_time, o.created_at) as placed_at,
      p.status as pickup_status, p.updated_at as pickup_updated_at
    from public.orders o
    left join public.pickup_tasks p on p.order_id = o.id
    where o.order_status not in ('已送达', '已退单', '已完结')
  ), item_state as materialized (
    select i.id, i.order_id, i.item_status
    from public.order_items i
    join active a on a.id = i.order_id
    where i.item_status not in ('已送达')
      and i.wash_decision not in ('return_cancelled', 'returned')
  ), log_events as materialized (
    select l.order_id, l.item_id,
      max(l.created_at) filter (where l.status = '已取件' or (l.item_id is not null and l.status = '已补取')) as picked_at,
      max(l.created_at) filter (where l.status = '已入厂') as inbound_at,
      max(l.created_at) filter (where l.status = '已出库') as outbound_at
    from public.status_logs l
    join active a on a.id = l.order_id
    where l.status in ('已取件', '已补取', '已入厂', '已出库')
    group by l.order_id, l.item_id
  ), scan_events as (
    select s.item_id,
      max(s.created_at) filter (where s.scan_type = 'factory_in') as inbound_at,
      max(s.created_at) filter (where s.scan_type = 'factory_out') as outbound_at
    from public.factory_scans s
    join item_state i on i.id = s.item_id
    group by s.item_id
  ), item_times as (
    select i.id, i.order_id, i.item_status, a.placed_at, a.pickup_status, a.pickup_updated_at,
      coalesce(ile.picked_at, ole.picked_at) as picked_at,
      greatest(ile.inbound_at, ole.inbound_at, s.inbound_at) as inbound_at,
      greatest(ile.outbound_at, ole.outbound_at, s.outbound_at) as outbound_at
    from item_state i
    join active a on a.id = i.order_id
    left join log_events ile on ile.order_id = i.order_id and ile.item_id = i.id
    left join log_events ole on ole.order_id = i.order_id and ole.item_id is null
    left join scan_events s on s.item_id = i.id
  ), matched_stages as (
    select t.*, case
      when item_status in ('待取件', '待补取', '未找到') then 'overdue-pickup'
      when item_status in ('已出库', '配送中') or (
        item_status = '异常' and outbound_at is not null
        and outbound_at >= greatest(inbound_at, picked_at, '-infinity'::timestamptz)
      ) then 'overdue-delivery'
      when item_status in ('已入厂', '清洗中') or (
        item_status in ('退洗', '异常') and inbound_at is not null
        and inbound_at >= coalesce(picked_at, '-infinity'::timestamptz)
      ) then 'overdue-outbound'
      when (item_status = '已取件' or (item_status in ('退洗', '异常') and picked_at is not null))
        and (picked_at is not null or pickup_status = '已取件') then 'overdue-record'
    end as key
    from item_times t
  ), started as (
    select order_id, id as item_id, key, case key
      when 'overdue-pickup' then placed_at
      when 'overdue-record' then coalesce(picked_at, pickup_updated_at)
      when 'overdue-outbound' then inbound_at
      when 'overdue-delivery' then outbound_at
    end as started_at
    from matched_stages
    where key is not null
    union all
    select a.id, null::uuid,
      case when coalesce(a.pickup_status, a.order_status) = '已取件' then 'overdue-record' else 'overdue-pickup' end,
      case when coalesce(a.pickup_status, a.order_status) = '已取件'
        then coalesce(l.picked_at, a.pickup_updated_at) else a.placed_at end
    from active a
    left join log_events l on l.order_id = a.id and l.item_id is null
    where coalesce(a.pickup_status, a.order_status) in ('待取件', '待补取', '未找到', '已取件')
      and not exists (select 1 from public.order_items i where i.order_id = a.id)
  )
  select coalesce(jsonb_agg(jsonb_build_object('order_id', s.order_id, 'item_id', s.item_id, 'key', s.key,
    'hours', extract(epoch from checked_at - s.started_at) / 3600)), '[]'::jsonb)
  into result from started s
  where isfinite(s.started_at)
    and s.started_at <= checked_at - case s.key
      when 'overdue-record' then interval '24 hours'
      when 'overdue-outbound' then interval '72 hours'
      else interval '48 hours'
    end
    and (p_context = 'admin'
      or (p_context = 'factory' and s.key in ('overdue-record', 'overdue-outbound'))
      or (p_context = 'courier' and s.key in ('overdue-pickup', 'overdue-delivery')));
  return result;
end;
$$;

revoke all on function public.read_laundry_overdue(text) from public, anon, service_role;
grant execute on function public.read_laundry_overdue(text) to authenticated;
commit;
