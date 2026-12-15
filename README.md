# SkillTrack — Employment Outcome Tracking

**Team Newton · Problem Statement P54 · Working Web MVP v1.0**

SkillTrack is a browser-based minimum viable prototype for following trainees after certification and recording employment outcomes, follow-ups and employer-verification status.

## Live website

After GitHub Pages deployment is enabled and the deployment workflow succeeds, the site will be available at:

https://karthickp16.github.io/SkillTrack-Employment-Outcome-Tracking/

## Run locally

No build tools or package installation are required.

1. Download or clone this repository.
2. Open a terminal in the project folder and run:

   ```bash
   python -m http.server 8080
   ```

3. Visit `http://localhost:8080`.

The site loads the compressed assets `app.part1.js.gz`, `app.part2.js.gz`, `app.part3.js.gz` and `styles.css.gz`. Readable source files are included in the source ZIP in the project assets.

## Main screens and working features

- **Admin Dashboard:** employment counts, placement indicator, verification count and follow-up overview.
- **Trainee Management:** register, search, filter and open trainee profiles.
- **Follow-up Tracker:** review 3-/6-month tasks, due dates, consent state and completion.
- **Employer Verification:** record pending, verified or unable-to-confirm status.
- **Impact Analytics:** calculate placement rate, average reported salary, verification coverage and job relevance.
- **Register Trainee:** generate a unique trainee ID and schedule 3-/6-month follow-ups.
- **Trainee Profile & Update:** review the trainee record and history; add employment updates, follow-ups and verification records.
- **Data export:** download a JSON backup and export employment updates as CSV.

## Database structure

The starter records are based on `Database/SkillTrack_Database.xlsx`:

1. `Trainees`
2. `EmploymentUpdates`
3. `FollowUps`
4. `EmployerVerification`

The same `Trainee_ID` links a trainee's registration to their updates, follow-ups and verification records.

## Current implementation status and limits

- Version 1.0 runs in a browser and stores changes in that browser's `localStorage`.
- Records do **not** sync across devices or users. There is no login/authentication or shared backend in this version.
- Follow-up reminders are not sent automatically.
- The app does not contact or authenticate employers. Verification is a manual record of confirmation received outside the app.
- Dashboard metrics are recalculated from the data stored in the current browser.
- Starter records are fictional. Contact-number and employer-contact placeholders from the source workbook are intentionally left blank.
- The Figma prototype and website are separate deliverables; this web app is not a live Figma-to-database integration.

Do not enter real trainee or employer personal information into this public demo. Before using real data, implement authentication, role-based access, row-level security, audit logs, retention controls and an approved consent/privacy process.

## Backend integration — next step

A starter relational schema is provided at [`supabase/schema.sql`](supabase/schema.sql). See [`Documentation/SUPABASE_SETUP.md`](Documentation/SUPABASE_SETUP.md) for setup instructions. The schema has **not** been applied to a live Supabase project, and this version does not connect to Supabase. Never put a Supabase service-role key in browser code.

## Figma reference

[SkillTrack — Employment Outcomes Prototype](https://www.figma.com/design/rYKhJJhyuxVWsArUqXoWc2/)

## Documentation

- [MVP implementation notes](Documentation/MVP_IMPLEMENTATION.md)
- [Supabase setup guide](Documentation/SUPABASE_SETUP.md)
- [Project overview](Documentation/PROJECT_OVERVIEW.md)
- [Presentation outline](Documentation/PRESENTATION_OUTLINE.md)

## Deployment

This repository includes a GitHub Actions workflow in `.github/workflows/deploy.yml`. In GitHub, open **Settings → Pages**, choose **GitHub Actions** as the deployment source, then push to `main` or run the workflow manually. The public URL above becomes available after the workflow succeeds.