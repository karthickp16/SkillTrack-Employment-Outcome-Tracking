# Project Overview — SkillTrack

## Project identity
- **Project:** SkillTrack — Employment Outcome Tracking System
- **Team:** Team Newton
- **Problem statement:** P54 — Difficulties in tracking employment outcomes, skill gaps, and the impact of skilling initiatives
- **Stakeholder focus:** Government skill-development programme administrators

## Objective
Track trainees after certification so programme administrators can understand employment status, job relevance, reported wages, follow-up progress and employer-verification status.

## Main user groups
- **Trainees seeking work:** need employment progress follow-up and support.
- **Employed trainees in mismatched roles:** may need better job matching or upskilling.
- **Programme officers:** need organised follow-up records and programme-level reporting.

## Proposed workflow
1. Register the trainee and record consent.
2. Assign a unique trainee ID.
3. Plan a three-month employment check-in.
4. Record employment status, company, role, salary where provided and job relevance.
5. Record employer-verification status where confirmation is obtained.
6. Plan a six-month follow-up and review changes over time.
7. Use accumulated records for programme-level analysis.

## Core indicators
- Employment / placement rate.
- Employer-verification coverage.
- Job relevance rate.
- Average reported monthly salary (using records with salary values only).
- Follow-up completion rate.

The presentation proposes a target of verifying at least 80% of eligible trainees within six months. This is a proposed benchmark, not a measured result from the sample workbook.

## Current deliverables
- Seven-screen Figma clickable design prototype.
- Excel workbook with four related worksheets.
- Browser-based SkillTrack Web MVP with seven main screens and functional local-data workflows.
- Project presentation and documentation.

## Current implementation status
The public website is deployed through GitHub Pages. It supports fictional sample records, trainee registration and profiles, employment updates, follow-up tracking, employer-verification status and calculated impact indicators.

The web MVP stores data in the current browser's `localStorage`. It is not connected to a shared backend. Figma, the website and Excel are separate deliverables.

## Current limitations
- No multi-user database or cloud sync.
- No user authentication or role-based access.
- Follow-up reminders are not automatically sent.
- Employer verification is recorded by an administrator after external confirmation; the app does not contact or authenticate employers.
- Dashboard analytics are calculated from the browser's local dataset.
- The workbook and website starter records are fictional.

## Future development
A future implementation could connect the interface to a secured backend database, provide authorised multi-user data entry, automate follow-up reminders, integrate a consent-based employer-verification workflow and generate live impact reports.

Before using real trainee information, implement authentication, role-based access, row-level security, audit logs, retention controls and an approved consent/privacy process.
