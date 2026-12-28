# SkillTrack — Supabase backend setup

This repository now contains a secure-schema starting point. A Supabase project is still required before authentication and shared data can run.

## 1. Create the Supabase project
1. Open https://supabase.com/dashboard and create a project named SkillTrack.
2. Save the database password privately; do not paste it into GitHub or ChatGPT.
3. Wait until the project is ready.

## 2. Apply the database schema
1. Open **SQL Editor** in the Supabase dashboard.
2. Open `supabase/schema.sql` in this repository.
3. Paste the complete SQL into a new query and run it.
4. Confirm that these tables exist: `profiles`, `trainees`, `employment_updates`, `follow_ups`, `employer_verifications`.

The script is intended for a NEW project. Do not run it over an existing production database without a reviewed migration and backup.

## 3. Configure authentication
- In Authentication settings, disable public sign-ups once account provisioning is handled by the trusted Edge Functions.
- Configure the allowed site URL to the GitHub Pages URL: https://karthickp16.github.io/SkillTrack-Employment-Outcome-Tracking/
- Configure email delivery and redirect URLs before inviting students.
- Use email/password or email-invite authentication with a verified email workflow.

## 4. Required server-side functions
The browser must never receive the Supabase service-role key or the one-time admin setup code. The intended server-side operations are:
- `register-first-admin`: accepts the one-time bootstrap secret, checks the database atomically using `claim_first_admin`, and creates the first admin only.
- `create-student`: verifies the caller is an admin, provisions the student's Auth account, and links it to a trainee record.
These functions must run as Supabase Edge Functions with secrets configured in the Supabase dashboard. Never implement these operations in public browser JavaScript.

## 5. Client configuration
The frontend may use only:
- Project URL
- Publishable key (or legacy anon key)

These are public client configuration values. Access is secured by Supabase Auth and Row Level Security, not by hiding the publishable key. Never use the service-role/secret key in `index.html`, GitHub Pages, or any client bundle.

## 6. Before calling it complete
The current website still uses LocalStorage and the login screens are UI-only until the frontend integration and Edge Functions are deployed. After configuration, test:
- First admin registration succeeds exactly once.
- Later admin registrations are rejected.
- Admin can create and manage trainees.
- Student cannot self-register, view another student's record, or change role.
- Student can submit only their own employment update.
- Admin-only follow-up, verification, exports and analytics work.
- Logout and expired sessions return to login.
- No private key or bootstrap secret appears in the built website or repository.

Use fictional test records until access controls and consent/privacy procedures are approved.
