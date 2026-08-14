create extension if not exists pgcrypto;

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  is_admin boolean not null default false,
  created_at timestamptz not null default now()
);
create table public.site_settings (
  id text primary key default 'main', hero_title_lt text, hero_title_en text,
  hero_text_lt text, hero_text_en text, hero_image_url text,
  impact_projects integer default 1, impact_countries integer default 1,
  impact_participants integer default 0, updated_at timestamptz not null default now()
);
insert into public.site_settings (id, hero_title_lt, hero_title_en, hero_text_lt, hero_text_en)
values ('main', 'Auginame talentą.\nStipriname žmogų.', 'Growing talent.\nStrengthening people.',
  'Padedame vaikams ir jaunimui atrasti judėjimo džiaugsmą, ugdyti pasitikėjimą ir augti komandoje.',
  'We help children and young people discover the joy of movement, build confidence and grow as a team.');

create table public.articles (
  id uuid primary key default gen_random_uuid(), slug text unique not null,
  title_lt text not null, title_en text, excerpt_lt text, excerpt_en text,
  content_lt text, content_en text, image_url text, seo_title_lt text, seo_title_en text,
  seo_description_lt text, seo_description_en text, social_image_url text,
  scheduled_at timestamptz, published_at timestamptz, status text not null default 'draft',
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table public.projects (
  id uuid primary key default gen_random_uuid(), slug text unique not null,
  title_lt text not null, title_en text, summary_lt text, summary_en text,
  description_lt text, description_en text, goal_lt text, goal_en text,
  audience_lt text, audience_en text, activities_lt text, activities_en text,
  outcomes_lt text, outcomes_en text, programme text, project_year text, project_code text,
  partner_name text, image_url text, gallery_urls text, document_links text,
  seo_title_lt text, seo_title_en text, seo_description_lt text, seo_description_en text,
  social_image_url text, scheduled_at timestamptz, published_at timestamptz,
  featured boolean not null default false, status text not null default 'draft',
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table public.team_members (
  id uuid primary key default gen_random_uuid(), name text not null, role_lt text, role_en text,
  bio_lt text, bio_en text, image_url text, email text, sort_order integer default 0,
  is_visible boolean not null default true, created_at timestamptz not null default now()
);
create table public.partners (
  id uuid primary key default gen_random_uuid(), name text not null, logo_url text,
  website_url text, sort_order integer default 0, is_visible boolean not null default true,
  created_at timestamptz not null default now()
);
create table public.inquiries (
  id uuid primary key default gen_random_uuid(), name text not null, email text not null,
  organization text, topic text not null default 'general', message text not null,
  language text default 'lt', status text not null default 'new', internal_notes text,
  assignee text, tags text, created_at timestamptz not null default now()
);
create table public.page_views (
  id bigint generated always as identity primary key, path text not null,
  created_at timestamptz not null default now()
);

create or replace function public.is_admin() returns boolean language sql stable security invoker
set search_path = '' as $$ select exists(select 1 from public.profiles p where p.id = auth.uid() and p.is_admin) $$;
create or replace function public.handle_new_user() returns trigger language plpgsql security definer
set search_path = '' as $$ begin insert into public.profiles(id) values(new.id); return new; end $$;
create trigger on_auth_user_created after insert on auth.users for each row execute procedure public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.site_settings enable row level security;
alter table public.articles enable row level security;
alter table public.projects enable row level security;
alter table public.team_members enable row level security;
alter table public.partners enable row level security;
alter table public.inquiries enable row level security;
alter table public.page_views enable row level security;

create policy "own profile" on public.profiles for select to authenticated using (id = (select auth.uid()));
create policy "public settings" on public.site_settings for select to anon, authenticated using (true);
create policy "published articles" on public.articles for select to anon, authenticated using (status = 'published' or public.is_admin());
create policy "published projects" on public.projects for select to anon, authenticated using (status = 'published' or public.is_admin());
create policy "visible team" on public.team_members for select to anon, authenticated using (is_visible or public.is_admin());
create policy "visible partners" on public.partners for select to anon, authenticated using (is_visible or public.is_admin());
create policy "public inquiries" on public.inquiries for insert to anon, authenticated with check (true);
create policy "public views" on public.page_views for insert to anon, authenticated with check (true);

create policy "admins settings" on public.site_settings for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admins articles" on public.articles for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admins projects" on public.projects for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admins team" on public.team_members for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admins partners" on public.partners for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admins inquiries" on public.inquiries for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admins views" on public.page_views for select to authenticated using (public.is_admin());

insert into storage.buckets (id, name, public) values ('site-media', 'site-media', true)
on conflict (id) do update set public = true;
create policy "public media read" on storage.objects for select to anon, authenticated using (bucket_id = 'site-media');
create policy "admin media insert" on storage.objects for insert to authenticated with check (bucket_id = 'site-media' and public.is_admin());
create policy "admin media update" on storage.objects for update to authenticated using (bucket_id = 'site-media' and public.is_admin()) with check (bucket_id = 'site-media' and public.is_admin());
create policy "admin media delete" on storage.objects for delete to authenticated using (bucket_id = 'site-media' and public.is_admin());
