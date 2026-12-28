-- SkillTrack secure Supabase schema
-- Apply to a NEW Supabase project using the SQL Editor.
-- Existing browser demo data is not migrated by this script.

create extension if not exists pgcrypto;

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  role text not null default 'student' check (role in ('admin','student')),
  created_at timestamptz not null default now()
);

create table public.trainees (
  trainee_id text primary key,
  auth_user_id uuid unique references auth.users(id) on delete set null,
  full_name text not null,
  email text,
  phone text,
  consent_given boolean not null default false,
  course text not null,
  training_centre text not null,
  certification_date date not null,
  employment_status text not null default 'Awaiting update'
    check (employment_status in ('Employed','Self-employed','Seeking job','Unemployed','Further training','Pursuing further studies','Awaiting update')),
  company_name text,
  job_role text,
  monthly_salary numeric(12,2) check (monthly_salary is null or monthly_salary >= 0),
  job_related_to_training text check (job_related_to_training in ('Yes','Partially','No','Not applicable','Not recorded')),
  verification_status text not null default 'Pending'
    check (verification_status in ('Pending','Verified','Unable to confirm')),
  last_updated date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.employment_updates (
  update_id uuid primary key default gen_random_uuid(),
  trainee_id text not null references public.trainees(trainee_id) on delete cascade,
  check_in_month text not null default 'Other' check (check_in_month in ('3 months','6 months','Other')),
  employment_status text not null check (employment_status in ('Employed','Self-employed','Seeking job','Unemployed','Further training','Pursuing further studies','Awaiting update')),
  company_name text,
  job_role text,
  monthly_salary numeric(12,2) check (monthly_salary is null or monthly_salary >= 0),
  job_related_to_training text check (job_related_to_training in ('Yes','Partially','No','Not applicable','Not recorded')),
  update_date date not null default current_date,
  notes text,
  submitted_by uuid references auth.users(id),
  created_at timestamptz not null default now()
);

create table public.follow_ups (
  follow_up_id uuid primary key default gen_random_uuid(),
  trainee_id text not null references public.trainees(trainee_id) on delete cascade,
  due_month text not null check (due_month in ('3 months','6 months','Other')),
  due_date date not null,
  follow_up_status text not null default 'Scheduled' check (follow_up_status in ('Scheduled','Due','Completed','Overdue','Consent needed')),
  notes text,
  completed_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.employer_verifications (
  verification_id uuid primary key default gen_random_uuid(),
  trainee_id text not null references public.trainees(trainee_id) on delete cascade,
  employer_name text,
  employer_contact text,
  verification_status text not null default 'Pending' check (verification_status in ('Pending','Verified','Unable to confirm')),
  verification_date date,
  notes text,
  verified_by uuid references auth.users(id),
  created_at timestamptz not null default now()
);

create index employment_updates_trainee_date_idx on public.employment_updates(trainee_id, update_date desc);
create index follow_ups_due_date_idx on public.follow_ups(due_date);
create index follow_ups_trainee_idx on public.follow_ups(trainee_id);
create index employer_verifications_trainee_idx on public.employer_verifications(trainee_id);

create or replace function public.current_user_is_admin()
returns boolean language sql stable security definer
set search_path = public
as $$
  select exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin');
$$;

create or replace function public.current_user_trainee_id()
returns text language sql stable security definer
set search_path = public
as $$
  select t.trainee_id from public.trainees t where t.auth_user_id = auth.uid() limit 1;
$$;

alter table public.profiles enable row level security;
alter table public.trainees enable row level security;
alter table public.employment_updates enable row level security;
alter table public.follow_ups enable row level security;
alter table public.employer_verifications enable row level security;

create policy "profiles read self or admin" on public.profiles
for select to authenticated using (id = auth.uid() or public.current_user_is_admin());

create policy "admins manage profiles" on public.profiles
for all to authenticated using (public.current_user_is_admin()) with check (public.current_user_is_admin());

create policy "admins manage trainees" on public.trainees
for all to authenticated using (public.current_user_is_admin()) with check (public.current_user_is_admin());

create policy "students read own trainee record" on public.trainees
for select to authenticated using (auth_user_id = auth.uid());

create policy "admins manage employment updates" on public.employment_updates
for all to authenticated using (public.current_user_is_admin()) with check (public.current_user_is_admin());

create policy "students read own employment updates" on public.employment_updates
for select to authenticated using (trainee_id = public.current_user_trainee_id());

create policy "students submit own employment updates" on public.employment_updates
for insert to authenticated with check (
  trainee_id = public.current_user_trainee_id() and submitted_by = auth.uid()
);

create policy "admins manage follow ups" on public.follow_ups
for all to authenticated using (public.current_user_is_admin()) with check (public.current_user_is_admin());

create policy "students read own follow ups" on public.follow_ups
for select to authenticated using (trainee_id = public.current_user_trainee_id());

create policy "admins manage employer verification" on public.employer_verifications
for all to authenticated using (public.current_user_is_admin()) with check (public.current_user_is_admin());

create or replace function public.claim_first_admin(p_user_id uuid, p_full_name text)
returns void language plpgsql security definer
set search_path = public
as $$
begin
  perform pg_advisory_xact_lock(8172026);
  if exists (select 1 from public.profiles where role = 'admin') then
    raise exception 'An administrator is already registered';
  end if;
  insert into public.profiles(id, full_name, role)
  values (p_user_id, p_full_name, 'admin')
  on conflict (id) do update set full_name = excluded.full_name, role = 'admin';
end;
$$;

revoke all on function public.claim_first_admin(uuid,text) from public, anon, authenticated;
grant execute on function public.claim_first_admin(uuid,text) to service_role;

create or replace function public.submit_student_employment_update(
  p_employment_status text,
  p_company_name text default null,
  p_job_role text default null,
  p_monthly_salary numeric default null,
  p_job_related_to_training text default null,
  p_notes text default null
)
returns uuid language plpgsql security definer
set search_path = public
as $$
declare
  v_trainee_id text;
  v_update_id uuid;
begin
  v_trainee_id := public.current_user_trainee_id();
  if v_trainee_id is null then raise exception 'No student profile is linked to this account'; end if;
  if not exists (select 1 from public.trainees where trainee_id = v_trainee_id and consent_given) then
    raise exception 'Consent is required before submitting an employment update';
  end if;
  insert into public.employment_updates(trainee_id, employment_status, company_name, job_role, monthly_salary, job_related_to_training, notes, submitted_by)
  values (v_trainee_id, p_employment_status, p_company_name, p_job_role, p_monthly_salary, p_job_related_to_training, p_notes, auth.uid())
  returning update_id into v_update_id;
  update public.trainees set employment_status=p_employment_status, company_name=p_company_name, job_role=p_job_role,
    monthly_salary=p_monthly_salary, job_related_to_training=p_job_related_to_training, last_updated=current_date, updated_at=now()
  where trainee_id=v_trainee_id;
  return v_update_id;
end;
$$;

revoke all on function public.submit_student_employment_update(text,text,text,numeric,text,text) from public, anon;
grant execute on function public.submit_student_employment_update(text,text,text,numeric,text,text) to authenticated;

grant usage on schema public to authenticated;
grant select on public.profiles, public.trainees, public.employment_updates, public.follow_ups, public.employer_verifications to authenticated;
grant insert, update, delete on public.trainees, public.profiles, public.employment_updates, public.follow_ups, public.employer_verifications to authenticated;

-- IMPORTANT:
-- Admin and student accounts must be provisioned by trusted Edge Functions.
-- Never allow public sign-up or let a browser write the role column.
-- Keep SUPABASE_SERVICE_ROLE_KEY and the one-time bootstrap secret in Edge Function secrets only.
-- Review the policies and test with separate admin/student accounts before using real personal data.
