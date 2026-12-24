-- SkoolLabs Custom 3D Printing Database Schema & RLS Policies
-- Paste and run this in Supabase -> SQL Editor

create extension if not exists "pgcrypto";

-- 1. PROFILES (Customer & Admin Role Management)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  email text not null unique,
  phone text,
  role text not null default 'customer' check (role in ('customer', 'admin')),
  created_at timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'full_name', ''))
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

create or replace function public.is_admin()
returns boolean language sql security definer stable as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- 2. CUSTOM ORDERS (DXF / CAD Files & Reference Images)
create table if not exists public.custom_orders (
  id uuid primary key default gen_random_uuid(),
  order_code text not null unique,
  user_id uuid references public.profiles(id) on delete set null,
  title text not null,
  upload_type text not null check (upload_type in ('CAD / 3D File', 'Reference Image')),
  file_path text not null,
  file_name text not null,
  file_size_bytes bigint not null default 0,
  material text not null,
  color text not null,
  dimensions_mm text,
  quantity integer not null default 1 check (quantity > 0),
  customer_name text not null,
  customer_email text not null,
  customer_phone text not null,
  city_pin text not null,
  notes text,
  quoted_price_inr integer,
  status text not null default 'Received'
    check (status in ('Received', 'Reviewing', 'Confirmed', 'Printing', 'Shipped', 'Delivered', 'Cancelled')),
  tracking_number text,
  created_at timestamptz not null default now()
);

-- 3. CONTACT MESSAGES
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  email text not null,
  message text not null,
  status text not null default 'New',
  created_at timestamptz not null default now()
);

-- ROW LEVEL SECURITY
alter table public.profiles enable row level security;
alter table public.custom_orders enable row level security;
alter table public.contact_messages enable row level security;

create policy "Users view own profile" on public.profiles
  for select using (auth.uid() = id or public.is_admin());

create policy "Users view own orders" on public.custom_orders
  for select using (
    auth.uid() = user_id
    or lower(customer_email) = lower(coalesce(auth.jwt()->>'email', ''))
    or public.is_admin()
  );

create policy "Admin update orders" on public.custom_orders
  for update using (public.is_admin());

create policy "Admin view contact messages" on public.contact_messages
  for select using (public.is_admin());

-- Create Private Storage Bucket for Customer Uploads
insert into storage.buckets (id, name, public)
values ('custom-uploads', 'custom-uploads', false)
on conflict (id) do nothing;
