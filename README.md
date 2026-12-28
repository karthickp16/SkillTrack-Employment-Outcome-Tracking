# SkillTrack — Employment Outcome Tracking

**Team Newton · Problem Statement P54 · Working Web MVP v1.0**

SkillTrack is a browser-based minimum viable prototype for following trainees after certification and recording employment outcomes, follow-ups and employer-verification status.

## Live website

**[Open SkillTrack](https://karthickp16.github.io/SkillTrack-Employment-Outcome-Tracking/)**

The public website is deployed with GitHub Pages. No sign-in is required for the fictional demo dataset.

## Run locally

No package installation or build step is needed.

1. Clone or download this repository.
2. Open a terminal in the project folder and run:

   ```bash
   python -m http.server 8080
   ```

3. Visit `http://localhost:8080`.

The deployed entry page contains a compressed application bundle and loads it in the browser. The GitHub Pages build is handled by `.github/workflows/deploy.yml`.

## Main screens and working features

- **Admin Dashboard:** employment counts, placement indicator, verification count, follow-up overview, recent updates and programme metrics.
- **Trainee Management:** list, search, filter and open trainee profiles.
- **Follow-up Tracker:** review three- and six-month tasks, due dates, consent state and completion status.
- **Employer Verification:** record pending, verified or unable-to-confirm status.
- **Impact Analytics:** calculate placement rate, average reported salary, verification coverage and job relevance.
- **Register Trainee:** create a trainee record with a generated unique ID and planned follow-ups.
- **Trainee Profile & Update:** review profile/history and add employment updates, follow-ups and verification records.
- **Data export:** download a JSON backup and export employment updates as CSV.

## Database structure

The starter records are based on `Database/SkillTrack_Database.xlsx`:

1. `Trainees`
2. `EmploymentUpdates`
3. `FollowUps`
4. `EmployerVerification`

The same `Trainee_ID` links a trainee's registration to their updates, follow-ups and verification records.

## Current implementation status and limits

- Version 1.0 is a working browser MVP. New changes are saved in that browser's `localStorage`.
- Records do **not** sync across devices or users. There is no login/authentication or shared backend in this version.
- Follow-up reminders are not automatically sent.
- The app does not contact or authenticate employers. Verification is a manual record of confirmation received outside the app.
- Dashboard metrics are recalculated from the data stored in the current browser.
- Starter records are fictional. Contact-number and employer-contact fields are left blank.
- The Figma prototype, website and Excel workbook are separate deliverables; the website is not connected to Figma or the Excel file.

Do not enter real trainee or employer personal information into this public demo. Before using real data, implement authentication, role-based access, row-level security, audit logs, retention controls and an approved consent/privacy process.

## Backend integration — next step

A role-based relational schema is provided at [`supabase/schema.sql`](supabase/schema.sql), with server-side Edge Functions for first-admin registration and admin-only student provisioning under [`supabase/functions`](supabase/functions). See [`Documentation/SUPABASE_SETUP.md`](Documentation/SUPABASE_SETUP.md) for deployment instructions. These backend files have **not** been deployed to a live Supabase project, and the website frontend is not yet connected to Supabase. Never put a Supabase service-role key or bootstrap secret in browser code.

## Figma reference

[SkillTrack — Employment Outcomes Prototype](https://www.figma.com/design/rYKhJJhyuxVWsArUqXoWc2/)

## Documentation

- [MVP implementation notes](Documentation/MVP_IMPLEMENTATION.md)
- [Supabase setup guide](Documentation/SUPABASE_SETUP.md)
- [Project overview](Documentation/PROJECT_OVERVIEW.md)
- [Presentation outline](Documentation/PRESENTATION_OUTLINE.md)

## Deployment

GitHub Pages is configured to use **GitHub Actions**. Each push to `main` runs the deployment workflow. See [workflow runs](https://github.com/karthickp16/SkillTrack-Employment-Outcome-Tracking/actions/workflows/deploy.yml) for deployment status.
