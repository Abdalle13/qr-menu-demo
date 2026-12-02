-- Pro QR Restaurant Menu & Table Ordering Schema
-- Run this once in your Supabase SQL Editor

create extension if not exists "pgcrypto";

create table if not exists restaurants (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  tagline text,
  welcome_headline text,
  hours text,
  location text,
  currency text not null default 'USD',
  banner_images jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists categories (
  id uuid primary key default gen_random_uuid(),
  restaurant_id uuid not null references restaurants(id) on delete cascade,
  slug text not null,
  name text not null,
  image_url text,
  accent_color text default '#FFF3E0',
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  unique (restaurant_id, slug)
);

create table if not exists menu_items (
  id uuid primary key default gen_random_uuid(),
  restaurant_id uuid not null references restaurants(id) on delete cascade,
  category_id uuid not null references categories(id) on delete cascade,
  slug text not null,
  name text not null,
  description text,
  price numeric(10, 2) not null,
  image_url text,
  badge text,
  is_available boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  unique (restaurant_id, slug)
);

create table if not exists modifier_groups (
  id uuid primary key default gen_random_uuid(),
  menu_item_id uuid not null references menu_items(id) on delete cascade,
  name text not null,
  is_required boolean not null default false,
  options jsonb not null default '[]'::jsonb
);

create table if not exists restaurant_tables (
  id uuid primary key default gen_random_uuid(),
  restaurant_id uuid not null references restaurants(id) on delete cascade,
  code text not null,
  label text not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  unique (restaurant_id, code)
);

create table if not exists orders (
  id uuid primary key default gen_random_uuid(),
  restaurant_id uuid not null references restaurants(id) on delete cascade,
  table_code text not null,
  status text not null default 'pending' check (status in ('pending', 'preparing', 'ready', 'served', 'paid', 'cancelled')),
  payment_method text default 'unpaid' check (payment_method in ('unpaid', 'cash', 'evc_plus', 'card')),
  total_amount numeric(10, 2) not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references orders(id) on delete cascade,
  menu_item_id uuid references menu_items(id) on delete set null,
  item_name text not null,
  unit_price numeric(10, 2) not null,
  quantity int not null check (quantity > 0),
  selected_modifiers jsonb not null default '{}'::jsonb,
  note text
);

create table if not exists feedback (
  id uuid primary key default gen_random_uuid(),
  restaurant_id uuid not null references restaurants(id) on delete cascade,
  table_code text not null,
  first_visit boolean not null default true,
  hygiene_rating int not null check (hygiene_rating between 1 and 5),
  satisfaction_rating int not null check (satisfaction_rating between 1 and 5),
  revisit_rating int not null check (revisit_rating between 1 and 5),
  comment text,
  customer_name text,
  customer_phone text,
  created_at timestamptz not null default now()
);

-- Enable Row Level Security
alter table restaurants enable row level security;
alter table categories enable row level security;
alter table menu_items enable row level security;
alter table modifier_groups enable row level security;
alter table restaurant_tables enable row level security;
alter table orders enable row level security;
alter table order_items enable row level security;
alter table feedback enable row level security;

-- Public read access for menu & tables
create policy "Public read restaurants" on restaurants for select using (true);
create policy "Public read categories" on categories for select using (true);
create policy "Public read menu_items" on menu_items for select using (true);
create policy "Public read modifier_groups" on modifier_groups for select using (true);
create policy "Public read tables" on restaurant_tables for select using (true);

-- Public insert & read for table orders & feedback
create policy "Public insert orders" on orders for insert with check (true);
create policy "Public read orders" on orders for select using (true);
create policy "Public insert order_items" on order_items for insert with check (true);
create policy "Public read order_items" on order_items for select using (true);
create policy "Public insert feedback" on feedback for insert with check (true);

-- Authenticated admin full access
create policy "Admin all restaurants" on restaurants for all using (auth.role() = 'authenticated');
create policy "Admin all categories" on categories for all using (auth.role() = 'authenticated');
create policy "Admin all menu_items" on menu_items for all using (auth.role() = 'authenticated');
create policy "Admin all modifier_groups" on modifier_groups for all using (auth.role() = 'authenticated');
create policy "Admin all tables" on restaurant_tables for all using (auth.role() = 'authenticated');
create policy "Admin all orders" on orders for all using (auth.role() = 'authenticated');
create policy "Admin all order_items" on order_items for all using (auth.role() = 'authenticated');
create policy "Admin all feedback" on feedback for all using (auth.role() = 'authenticated');

-- Enable Realtime on orders for Live Kitchen Board
alter publication supabase_realtime add table orders;

grant usage on schema public to anon, authenticated, service_role;
grant all on all tables in schema public to anon, authenticated, service_role;
grant all on all sequences in schema public to anon, authenticated, service_role;
