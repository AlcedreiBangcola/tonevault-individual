-- Run once in a NEW individual Supabase project, before seed.sql.
begin;
create table public.products (
  id bigint generated always as identity primary key,
  sku text not null unique,
  name text not null,
  category text not null,
  price numeric(10,2) not null check (price >= 0),
  stock integer not null default 0 check (stock >= 0),
  image_url text,
  description text,
  finish text,
  created_at timestamptz not null default now()
);
create table public.orders (
  id bigint generated always as identity primary key,
  token uuid not null default gen_random_uuid(),
  customer_name text not null,
  customer_email text not null,
  subtotal numeric(10,2) not null default 0,
  shipping numeric(10,2) not null default 0,
  total numeric(10,2) not null default 0,
  created_at timestamptz not null default now()
);
create table public.order_items (
  id bigint generated always as identity primary key,
  order_id bigint not null references public.orders(id) on delete cascade,
  product_id bigint not null references public.products(id),
  quantity integer not null check (quantity > 0),
  unit_price numeric(10,2) not null,
  line_total numeric(10,2) not null
);

alter table public.products enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
-- Remove any automatic grants; expose only catalog reads.
revoke all on public.products, public.orders, public.order_items from anon, authenticated;
grant select on public.products to anon;
create policy "anyone may read products" on public.products for select to anon using (true);
-- No order/order-item read or write policies in this stage.
create index order_items_order_id_idx on public.order_items(order_id);
create index order_items_product_id_idx on public.order_items(product_id);
commit;
