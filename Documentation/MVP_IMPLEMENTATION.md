# SkillTrack Web MVP — Implementation Notes

## Purpose
This web MVP demonstrates the core SkillTrack journey: register a trainee, record follow-ups after certification, capture employment updates, record employer-verification status and calculate programme indicators.

## Screens
| Screen | Main capability |
|---|---|
| Admin Dashboard | Counts, employment-status visualisations, latest updates and follow-up overview |
| Trainee Management | Search/filter trainees and open a profile |
| Follow-up Tracker | Review due dates, consent state and completion |
| Employer Verification | Record pending, verified or unable-to-confirm status |
| Impact Analytics | Calculate placement, salary, verification and job-relevance indicators |
| Register Trainee | Create a profile and schedule 3-/6-month check-ins |
| Trainee Profile & Update | Review profile/history and add employment, follow-up or verification records |

## Data model
The browser demo contains four collections corresponding to the Excel workbook: `trainees`, `updates`, `followUps` and `verifications`. The shared `traineeId` links the records. A trainee can have multiple employment updates, follow-ups and verification records over time.

## Behaviour included
- A unique trainee ID is generated on registration.
- Registration adds three- and six-month follow-up tasks based on certification date.
- If consent is not recorded, follow-ups are marked `Consent needed` and cannot be completed.
- Employment updates are separate records so that a trainee's history is preserved.
- Employer verification is a separate record. The app never claims to contact an employer; users should mark `Verified` only after receiving confirmation outside the app.
- Programme indicators are recalculated after each change.
- JSON backup and employment-update CSV export are available.

## Metric definitions
- **Placement rate:** trainees whose latest employment status is `Employed` divided by all registered trainees.
- **Average reported monthly salary:** mean of non-empty salary amounts on the latest update for trainees whose latest status is `Employed`.
- **Verification coverage:** unique trainees with a `Verified` employer record divided by trainees whose latest status is `Employed`.
- **Job relevance:** among employed trainees with a known relevance response, `Yes` and `Partially` responses divided by all known responses.
- **Follow-up completion:** completed follow-up records divided by all follow-up records.

These are prototype indicators, not independent placement-audit results.

## Hosting and storage
- The public MVP is hosted through GitHub Pages.
- It starts from `index.html`; the current deployed entry page contains the bundled app assets.
- Changes are saved in browser `localStorage`.
- Data does not sync to other people or devices. There is no login or role-based access.
- The Supabase schema is a starter and has not been applied to a live project.

## Security and privacy
Only fictional sample data should be used. Before actual trainee information is entered, connect a backend database, configure authentication and row-level security, restrict staff access, and define consent, retention, correction and deletion procedures.
