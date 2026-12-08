-- For the current laundry project bjlimqtrkdokmjpdcraa. Validate in staging before enabling the frontend route.
begin;

create or replace function public.read_laundry_label_batch(p_batch_date date, p_after uuid)
returns jsonb
language plpgsql stable security invoker
set search_path = ''
as $$
declare
  batch_date date;
  dates jsonb;
  print_counts jsonb;
  label_rows jsonb;
begin
  if auth.uid() is null or public.current_user_role() is distinct from 'admin' then
    raise exception '只有管理员可以读取水洗标批次。' using errcode = '42501';
  end if;

  if p_after is null then
    with available_dates as (
      select distinct coalesce(case when o.source = 'douyin' then p.pickup_date end,
        (timezone('Asia/Shanghai', coalesce(o.pay_time, o.order_time, o.created_at)) + interval '6 hours')::date) as date_key
      from public.orders o left join public.pickup_tasks p on p.order_id = o.id and o.source = 'douyin'
      where exists (select 1 from public.order_items i where i.order_id = o.id)
    )
    select coalesce(jsonb_agg(date_key order by date_key desc), '[]'::jsonb),
      coalesce(p_batch_date, max(date_key), (timezone('Asia/Shanghai', now()) + interval '6 hours')::date)
    into dates, batch_date from available_dates;

    select coalesce(jsonb_object_agg(print_batch, label_count), '{}'::jsonb) into print_counts
    from (
      select wash_label_print_batch_id as print_batch, count(*) as label_count
      from public.order_items where wash_label_print_batch_id is not null
      group by wash_label_print_batch_id
    ) batches;
  else
    batch_date := p_batch_date;
  end if;

  with items as (
    select i.id, i.barcode, i.source_key, i.product_name, i.spec, i.item_status, i.settlement_category,
      i.settlement_category_confirmed, i.settlement_other_name, i.settlement_other_unit, i.settlement_cost_snapshot,
      i.wash_decision, i.price_adjustment_type, i.price_adjustment_amount, i.wash_decision_reason, i.wash_decision_note,
      i.wash_label_print_batch_id, i.wash_label_print_position,
      jsonb_build_object('id', o.id, 'merchant', o.merchant, 'order_no', o.order_no, 'customer_name', o.customer_name,
        'phone', o.phone, 'school', o.school, 'campus', o.campus, 'building', o.building, 'address', o.address,
        'paid_amount', o.paid_amount, 'order_time', o.order_time, 'pay_time', o.pay_time, 'created_at', o.created_at,
        'source', o.source, 'pickup_tasks', jsonb_build_object('pickup_date', p.pickup_date)) as orders
    from public.order_items i join public.orders o on o.id = i.order_id
    left join public.pickup_tasks p on p.order_id = o.id and o.source = 'douyin'
    where (p_after is null or i.id > p_after)
      and coalesce(case when o.source = 'douyin' then p.pickup_date end,
        (timezone('Asia/Shanghai', coalesce(o.pay_time, o.order_time, o.created_at)) + interval '6 hours')::date) = batch_date
    order by i.id limit 1000
  )
  select coalesce(jsonb_agg(to_jsonb(items) order by items.id), '[]'::jsonb) into label_rows from items;

  return jsonb_build_object('rows', label_rows, 'batch_date', batch_date, 'batch_dates', dates, 'print_counts', print_counts);
end;
$$;

revoke all on function public.read_laundry_label_batch(date, uuid) from public, anon, service_role;
grant execute on function public.read_laundry_label_batch(date, uuid) to authenticated;

notify pgrst, 'reload schema';
commit;
