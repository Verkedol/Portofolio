-- =============================================================================
-- PanggungHub Bandung — One-Stop Event Ecosystem (Bandung Raya)
-- Supabase PostgreSQL Schema + Row Level Security (RLS)
-- =============================================================================

create extension if not exists "pgcrypto";

-- -----------------------------------------------------------------------------
-- 1. PROFILES (Linked to auth.users)
-- -----------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  role text not null check (role in ('client', 'talent', 'eo_wo')),
  area text not null default 'Bandung Pusat & Braga',
  avatar_url text,
  whatsapp text,
  is_verified boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- -----------------------------------------------------------------------------
-- 2. TALENTS (Band, Penyanyi, MC, DJ)
-- -----------------------------------------------------------------------------
create table if not exists public.talents (
  id uuid primary key default gen_random_uuid(),
  slug text unique,
  profile_id uuid not null references public.profiles(id) on delete cascade,
  entity_type text not null default 'personal' check (entity_type in ('personal', 'band')),
  stage_name text not null,
  tagline text not null default '',
  category text not null check (category in ('Band', 'Penyanyi', 'MC', 'DJ')),
  genres text[] not null default '{}',
  base_price integer not null check (base_price >= 0),
  rating numeric(2,1) not null default 4.9,
  review_count integer not null default 0,
  video_url text,
  packages jsonb not null default '[]'::jsonb,
  members jsonb not null default '[]'::jsonb,
  social_links jsonb not null default '{}'::jsonb,
  media_catalog jsonb not null default '[]'::jsonb,
  bio text not null default '',
  cover_image text,
  created_at timestamptz not null default now()
);

-- -----------------------------------------------------------------------------
-- 3. EO & WO PROFILES
-- -----------------------------------------------------------------------------
create table if not exists public.eo_profiles (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references public.profiles(id) on delete cascade,
  company_name text not null,
  specialties text[] not null default '{}',
  min_budget integer not null check (min_budget >= 0),
  portfolio_summary text not null default '',
  completed_events integer not null default 0,
  rating numeric(2,1) not null default 4.9,
  cover_image text,
  created_at timestamptz not null default now()
);

-- -----------------------------------------------------------------------------
-- 4. EVENTS (Acara Publik & Open Gig)
-- -----------------------------------------------------------------------------
create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  creator_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  type text not null check (type in ('public_event', 'open_gig')),
  area text not null,
  venue text not null,
  event_date date not null,
  event_time text default '19:30 WIB',
  budget integer not null default 0,
  description text not null default '',
  needed_category text,
  status text not null default 'open' check (status in ('open', 'closed', 'completed')),
  cover_image text,
  created_at timestamptz not null default now()
);

-- -----------------------------------------------------------------------------
-- 5. EVENT BRIEFS (Tender Mini Klien -> EO/WO)
-- -----------------------------------------------------------------------------
create table if not exists public.event_briefs (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.profiles(id) on delete cascade,
  target_eo_id uuid references public.eo_profiles(id) on delete set null,
  event_type text not null,
  area text not null,
  event_date date not null,
  guest_count integer not null check (guest_count > 0),
  budget_range text not null,
  include_talent_bundle boolean not null default false,
  notes text not null default '',
  status text not null default 'open' check (status in ('open', 'in_review', 'awarded', 'closed')),
  created_at timestamptz not null default now()
);

-- -----------------------------------------------------------------------------
-- 6. BOOKINGS (Talent Booking + Sistem Escrow 5%)
-- -----------------------------------------------------------------------------
create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.profiles(id) on delete cascade,
  talent_id uuid not null references public.talents(id) on delete cascade,
  event_date date not null,
  package_name text not null,
  venue_area text not null default 'Bandung Pusat & Braga',
  notes text default '',
  total_amount integer not null check (total_amount >= 0),
  platform_fee integer not null check (platform_fee >= 0),
  escrow_status text not null default 'pending' check (escrow_status in ('pending', 'held', 'released', 'cancelled')),
  created_at timestamptz not null default now()
);

-- -----------------------------------------------------------------------------
-- 7. GIG APPLICATIONS (Lamaran Talent ke Open Gig)
-- -----------------------------------------------------------------------------
create table if not exists public.gig_applications (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events(id) on delete cascade,
  talent_id uuid not null references public.talents(id) on delete cascade,
  pitch_message text not null,
  portfolio_url text,
  proposed_fee integer not null check (proposed_fee >= 0),
  status text not null default 'submitted' check (status in ('submitted', 'shortlisted', 'accepted', 'rejected')),
  created_at timestamptz not null default now()
);

-- -----------------------------------------------------------------------------
-- 8. BRIEF PROPOSALS (Penawaran EO/WO terhadap Event Brief Klien)
-- -----------------------------------------------------------------------------
create table if not exists public.brief_proposals (
  id uuid primary key default gen_random_uuid(),
  brief_id uuid not null references public.event_briefs(id) on delete cascade,
  eo_id uuid not null references public.eo_profiles(id) on delete cascade,
  quoted_budget integer not null check (quoted_budget >= 0),
  proposal_note text not null,
  status text not null default 'sent' check (status in ('sent', 'accepted', 'declined')),
  created_at timestamptz not null default now()
);

-- Indexes for Bandung Area & Marketplace filtering
create index if not exists idx_profiles_area on public.profiles(area);
create index if not exists idx_talents_category on public.talents(category);
create index if not exists idx_events_type_area on public.events(type, area);
create index if not exists idx_event_briefs_area on public.event_briefs(area, status);
create index if not exists idx_bookings_client on public.bookings(client_id);
create index if not exists idx_bookings_talent on public.bookings(talent_id);
create index if not exists idx_gig_apps_event on public.gig_applications(event_id);

-- =============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- =============================================================================
alter table public.profiles enable row level security;
alter table public.talents enable row level security;
alter table public.eo_profiles enable row level security;
alter table public.events enable row level security;
alter table public.event_briefs enable row level security;
alter table public.bookings enable row level security;
alter table public.gig_applications enable row level security;
alter table public.brief_proposals enable row level security;

-- Profiles: public read, self write
create policy "Profiles are viewable by everyone"
  on public.profiles for select using (true);

create policy "Users can insert own profile"
  on public.profiles for insert with check (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update using (auth.uid() = id);

-- Talents: public read, owner manage
create policy "Talents are viewable by everyone"
  on public.talents for select using (true);

create policy "Talent owners can manage own talent listing"
  on public.talents for all using (auth.uid() = profile_id);

-- EO Profiles: public read, owner manage
create policy "EO profiles are viewable by everyone"
  on public.eo_profiles for select using (true);

create policy "EO owners can manage own EO profile"
  on public.eo_profiles for all using (auth.uid() = profile_id);

-- Events (Public Events & Open Gigs): public read, creator manage
create policy "Events are viewable by everyone"
  on public.events for select using (true);

create policy "Authenticated EO or clients can create events"
  on public.events for insert with check (auth.uid() = creator_id);

create policy "Creators can update own events"
  on public.events for update using (auth.uid() = creator_id);

-- Event Briefs: viewable by owner client and verified EO/WO users
create policy "Briefs viewable by client owner or EO/WO"
  on public.event_briefs for select using (
    auth.uid() = client_id
    or exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role = 'eo_wo'
    )
  );

create policy "Clients can create own briefs"
  on public.event_briefs for insert with check (auth.uid() = client_id);

create policy "Clients can update own briefs"
  on public.event_briefs for update using (auth.uid() = client_id);

-- Bookings: viewable & updatable by client or booked talent owner
create policy "Bookings viewable by client or talent"
  on public.bookings for select using (
    auth.uid() = client_id
    or exists (
      select 1 from public.talents t
      where t.id = bookings.talent_id and t.profile_id = auth.uid()
    )
  );

create policy "Clients can create bookings"
  on public.bookings for insert with check (auth.uid() = client_id);

create policy "Booking participants can update escrow status"
  on public.bookings for update using (
    auth.uid() = client_id
    or exists (
      select 1 from public.talents t
      where t.id = bookings.talent_id and t.profile_id = auth.uid()
    )
  );

-- Gig Applications: viewable by applicant talent or event creator
create policy "Gig applications viewable by applicant or creator"
  on public.gig_applications for select using (
    exists (
      select 1 from public.talents t
      where t.id = gig_applications.talent_id and t.profile_id = auth.uid()
    )
    or exists (
      select 1 from public.events e
      where e.id = gig_applications.event_id and e.creator_id = auth.uid()
    )
  );

create policy "Talents can submit gig applications"
  on public.gig_applications for insert with check (
    exists (
      select 1 from public.talents t
      where t.id = gig_applications.talent_id and t.profile_id = auth.uid()
    )
  );

create policy "Event creators can update gig application status"
  on public.gig_applications for update using (
    exists (
      select 1 from public.events e
      where e.id = gig_applications.event_id and e.creator_id = auth.uid()
    )
  );

-- Brief Proposals: viewable by EO author or Brief client owner
create policy "Proposals viewable by EO or client owner"
  on public.brief_proposals for select using (
    exists (
      select 1 from public.eo_profiles eo
      where eo.id = brief_proposals.eo_id and eo.profile_id = auth.uid()
    )
    or exists (
      select 1 from public.event_briefs b
      where b.id = brief_proposals.brief_id and b.client_id = auth.uid()
    )
  );

create policy "EO can submit proposals"
  on public.brief_proposals for insert with check (
    exists (
      select 1 from public.eo_profiles eo
      where eo.id = brief_proposals.eo_id and eo.profile_id = auth.uid()
    )
  );
