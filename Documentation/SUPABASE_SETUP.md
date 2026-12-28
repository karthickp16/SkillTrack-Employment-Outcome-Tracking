# SkillTrack — Supabase backend setup

The repository now includes a role-based database schema and two server-side Edge Functions. A Supabase project is still required before the website can authenticate users or store shared records.

## 1. Create the Supabase project
1. Open https://supabase.com/dashboard and create a project named SkillTrack.
2. Save the database password privately.
3. Wait until the project is ready.

## 2. Apply the database schema
1. Open **SQL Editor** in Supabase.
2. Open `supabase/schema.sql` from this repository.
3. Run the complete SQL in a NEW project.
4. Confirm these tables exist: `profiles`, `trainees`, `employment_updates`, `follow_ups`, `employer_verifications`.

This script is intended for a new project. Do not run it over an existing database without a reviewed migration and backup.

## 3. Deploy the server-side functions
Install the Supabase CLI, sign in, and link the local repository to your project:

```bash
supabase login
supabase link --project-ref YOUR_PROJECT_REF
supabase functions deploy register-first-admin
supabase functions deploy create-student
```

Set the one-time bootstrap code as a server-side secret. Choose a long, random value and keep it private:

```bash
supabase secrets set SKILLTRACK_ADMIN_SETUP_CODE="YOUR_LONG_RANDOM_SETUP_CODE"
```

Supabase supplies the project URL and service-role key to Edge Functions as environment variables. If your project environment does not expose them automatically, set them as function secrets in the dashboard. Never place the service-role key or bootstrap code in browser JavaScript, GitHub Pages, or a public repository.

## 4. Configure authentication
- Disable public sign-ups. Accounts are provisioned by the trusted Edge Functions.
- Set the Site URL to https://karthickp16.github.io/SkillTrack-Employment-Outcome-Tracking/
- Add the GitHub Pages URL to allowed redirect URLs.
- Configure email delivery so student invitations can be delivered.
- The first administrator registers once through the `register-first-admin` function. Later attempts are rejected by the database's atomic first-admin claim.
- Administrators create students through `create-student`; the student receives an invitation email.

## 5. Frontend connection still required
The current `index.html` has not yet been wired to Supabase. To complete that work, the website needs the project's **Project URL** and **publishable key** (or legacy anon key). These are public client configuration values; RLS protects the data. Do not share or expose the service-role key.

## 6. Security model in the schema
- Profiles have an admin/student role. Browser users cannot self-assign a role.
- Admins can manage trainee, follow-up and verification records.
- Students can read only their own trainee profile and follow-up records.
- Students can submit employment updates through a database function that checks their linked account and consent.
- Row Level Security is enabled on all application tables.

## 7. Verify before real data
Test first-admin registration exactly once, admin sign-in, student invitation, role restrictions, cross-student isolation, consent checks, updates, exports, logout and expired sessions using fictional records. The Edge Functions and SQL must be deployed before any of these server-side flows can work. The current browser demo still uses LocalStorage until frontend integration is completed.

Use real trainee information only after the project owner has approved consent, privacy, retention, correction and deletion procedures.
