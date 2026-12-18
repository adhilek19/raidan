-- Run this entire script once in Supabase Dashboard -> SQL Editor

-- 1. Create products table
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  weight text not null default '500g / 1kg',
  rating text not null default '5.0',
  description text not null default '',
  price_500g integer not null,
  price_1kg integer not null,
  image_url text not null,
  category text not null default 'seafood',
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- 2. Enable Row Level Security
alter table public.products enable row level security;

-- Public can view products
create policy "Public can read products"
on public.products for select
to anon, authenticated
using (true);

-- Only logged-in admin can insert, update, delete
create policy "Authenticated users can insert products"
on public.products for insert
to authenticated
with check (true);

create policy "Authenticated users can update products"
on public.products for update
to authenticated
using (true)
with check (true);

create policy "Authenticated users can delete products"
on public.products for delete
to authenticated
using (true);

-- 3. Create public storage bucket for product images
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

create policy "Public can view product images"
on storage.objects for select
to anon, authenticated
using (bucket_id = 'product-images');

create policy "Authenticated users can upload product images"
on storage.objects for insert
to authenticated
with check (bucket_id = 'product-images');

create policy "Authenticated users can update product images"
on storage.objects for update
to authenticated
using (bucket_id = 'product-images');

create policy "Authenticated users can delete product images"
on storage.objects for delete
to authenticated
using (bucket_id = 'product-images');

-- 4. Seed initial 4 Raidan Pickles products
insert into public.products (name, weight, rating, description, price_500g, price_1kg, image_url, category, sort_order)
values
  (
    'Raidan Fish (Tuna) Pickle',
    '500g / 1kg',
    '5.0',
    'Authentic Kerala tuna fish pickle slow-cooked in cold-pressed gingelly oil & hand-ground Malabar spices.',
    500,
    1000,
    'images/Raidan Fish Tuna Pickle Poster.png',
    'seafood',
    1
  ),
  (
    'Raidan Dried Fish Pickle',
    '500g / 1kg',
    '5.0',
    'Traditional Kerala dried fish pickle prepared with roasted spices, garlic, curry leaves & pure sesame oil.',
    600,
    1100,
    'images/Raidan Dried Fish Pickle Jar Display.png',
    'seafood',
    2
  ),
  (
    'Raidan Beef Pickle',
    '500g / 1kg',
    '5.0',
    'Tender slow-roasted beef cuts tossed with Tellicherry black pepper, garlic & caramelized shallots.',
    500,
    1000,
    'images/Raidan Beef Pickle Showcase.png',
    'meat',
    3
  ),
  (
    'Raidan Chicken Pickle',
    '500g / 1kg',
    '5.0',
    'Boneless country chicken cuts slow-braised with curry leaves, crushed garlic & fiery red masala.',
    500,
    1000,
    'images/Raidan Chicken Pickle Product Showcase.png',
    'meat',
    4
  );
