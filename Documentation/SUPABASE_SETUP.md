# Supabase Setup — Next Integration Step

The SkillTrack Web MVP currently uses browser `localStorage`. This guide describes the next step for shared, multi-user data. A Supabase project has **not** been created or connected.

## 1. Create a project
1. Open https://supabase.com/dashboard.
2. Sign in and create a new project for SkillTrack.
3. Choose a strong database password and keep it private.
4. Wait for the database to finish provisioning.

## 2. Create the tables
1. Open the project's SQL Editor.
2. Open `supabase/schema.sql` from this repository.
3. Review the SQL and run it in your project.
4. Confirm the tables: `trainees`, `employment_updates`, `follow_ups`, and `employer_verifications`.

## 3. Security before real records
- Enable Row Level Security (RLS) on all four tables.
- Configure Supabase Authentication.
- Create authorised staff roles and least-privilege policies.
- Keep the service-role key on a trusted server only. Never put it in browser JavaScript.
- Decide how consent, access, audit logs, retention, correction and deletion will be handled.

## 4. Frontend integration
The current app is not yet wired to Supabase. Once the project exists and security policies have been reviewed, the frontend can be updated to use the project's URL and publishable/anon key for authorised browser access. Do not paste private keys or passwords into a public GitHub repository or chat.

## 5. Verify before production
Test registration, updates, follow-up tasks, consent restrictions, employer-verification status, analytics, access control and data export with fictional records first. Use real data only after the project owner has approved the privacy and security design.