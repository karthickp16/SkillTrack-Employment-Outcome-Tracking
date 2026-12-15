-- SkillTrack relational schema starter (Supabase / PostgreSQL)
-- Apply only after a Supabase project is created and authorised.
-- Configure Authentication, RLS policies and roles before any real data.

create extension if not exists pgcrypto;

create table if not exists public.trainees (
  trainee_id text primary key,
  full_name text not null,
  phone text,
  consent_given boolean not null default false,
  course text not null,
  training_centre text not null,
  certification_date date not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.employment_updates (
  update_id text primary key,
  trainee_id text not null references public.trainees(trainee_id) on delete cascade,
  check_in_month text not null check (check_in_month in ('3 months','6 months','Other')),
  employment_status text not null check (employment_status in ('Employed','Self-employed','Seeking job','Unemployed','Further training','Pursuing further studies')),
  company_name text,
  job_role text,
  monthly_salary numeric(12,2) check (monthly_salary is null or monthly_salary >= 0),
  job_related_to_training text check (job_related_to_training in ('Yes','Partially','No','Not applicable','Not recorded')),
  update_date date not null,
  notes text,
  created_at timestamptz not null default now()
);

create table if not exists public.follow_ups (
  follow_up_id text primary key,
  trainee_id text not null references public.trainees(trainee_id) on delete cascade,
  due_month text not null check (due_month in ('3 months','6 months','Other')),
  due_date date not null,
  follow_up_status text not null check (follow_up_status in ('Scheduled','Due','Completed','Overdue','Consent needed')),
  notes text,
  completed_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.employer_verifications (
  verification_id text primary key,
  trainee_id text not null references public.trainees(trainee_id) on delete cascade,
  employer_name text,
  employer_contact text,
  verification_status text not null check (verification_status in ('Pending','Verified','Unable to confirm')),
  verification_date date,
  notes text,
  created_at timestamptz not null default now()
);

create index if not exists idx_employment_updates_trainee_date on public.employment_updates(trainee_id, update_date desc);
create index if not exists idx_follow_ups_due_date on public.follow_ups(due_date);
create index if not exists idx_follow_ups_trainee on public.follow_ups(trainee_id);
create index if not exists idx_verifications_trainee on public.employer_verifications(trainee_id);

-- SECURITY CHECKLIST BEFORE REAL DATA:
-- 1. Enable RLS on every table.
-- 2. Create authenticated admin/officer roles and least-privilege policies.
-- 3. Never expose a service_role key in browser code.
-- 4. Define consent, access, correction, retention and deletion procedures.
-- 5. Add audit logging for employment and verification changes.