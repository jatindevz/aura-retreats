-- Full Aura Retreats database schema for Supabase
-- Run this SQL in the Supabase SQL editor to create the application tables.

create extension if not exists "pgcrypto";

create table if not exists public.rooms (
  id text primary key,
  name text not null,
  description text not null,
  image text not null,
  price int not null default 0,
  size int not null default 0,
  occupancy int not null default 1,
  amenities text[] not null default array[]::text[],
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.restaurants (
  id text primary key,
  name text not null,
  description text not null,
  image text not null,
  cuisine text not null,
  price_range text not null,
  rating numeric(3,2) not null default 0,
  hours text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.treatments (
  id text primary key,
  name text not null,
  description text not null,
  image text not null,
  duration int not null default 0,
  price int not null default 0,
  benefits text[] not null default array[]::text[],
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.experiences (
  id text primary key,
  name text not null,
  description text not null,
  image text not null,
  duration int not null default 0,
  price int not null default 0,
  max_guests int not null default 1,
  highlights text[] not null default array[]::text[],
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid null,
  email text null,
  full_name text null,
  item_type text not null check (item_type in ('room', 'restaurant', 'treatment', 'experience')),
  item_id text not null,
  item_name text not null,
  start_date timestamptz null,
  end_date timestamptz null,
  time_slot text null,
  guests int not null default 1,
  total int not null default 0,
  status text not null default 'Confirmed',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  email text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table if exists public.bookings
  add constraint bookings_user_id_fkey foreign key (user_id) references auth.users (id) on delete set null;

create index if not exists bookings_item_type_item_id_idx on public.bookings (item_type, item_id);
create index if not exists bookings_start_date_idx on public.bookings (start_date);
create index if not exists bookings_end_date_idx on public.bookings (end_date);
create index if not exists bookings_user_id_idx on public.bookings (user_id);
create index if not exists rooms_price_idx on public.rooms (price);
create index if not exists restaurants_cuisine_idx on public.restaurants (cuisine);
create index if not exists treatments_price_idx on public.treatments (price);
create index if not exists experiences_price_idx on public.experiences (price);
