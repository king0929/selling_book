create table if not exists public.products (
  id text primary key,
  type text not null check (type in ('package', 'book')),
  title text not null,
  author text,
  category text not null,
  price numeric(10, 2) not null check (price >= 0),
  original_price numeric(10, 2),
  cover_image text not null,
  description text not null,
  detail text,
  books_count integer,
  books_list jsonb,
  long_description text,
  target_audience text,
  detailed_books jsonb,
  tags jsonb,
  specs text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.orders (
  id text primary key,
  packages_count integer not null default 0,
  books_count integer not null default 0,
  actual_count integer not null default 0,
  total_price numeric(10, 2) not null default 0,
  status text not null default '已提交' check (status in ('待确认', '已提交', '已完成')),
  customer_name text not null,
  customer_phone text not null,
  customer_school text,
  customer_location text,
  customer_remarks text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.order_items (
  id bigserial primary key,
  order_id text not null references public.orders(id) on delete cascade,
  product_id text not null references public.products(id),
  type text not null check (type in ('package', 'book')),
  quantity integer not null check (quantity > 0),
  unit_price numeric(10, 2) not null check (unit_price >= 0),
  subtotal numeric(10, 2) not null check (subtotal >= 0),
  title_snapshot text not null,
  subtitle_snapshot text not null,
  cover_image_snapshot text,
  created_at timestamptz not null default now()
);

create index if not exists idx_products_type on public.products(type);
create index if not exists idx_orders_created_at on public.orders(created_at desc);
create index if not exists idx_order_items_order_id on public.order_items(order_id);
