# SkillTrack – Employment Outcome Tracking System

**Team Newton | Problem Statement P54 | Web-Based Prototype**

SkillTrack is a web-based employment outcome tracking system designed to help skill-development programme administrators follow trainees after they complete their training. It brings trainee registration, employment updates, follow-up records, employer-verification status and impact summaries together in one place.

## Live project

- **Website:** https://karthickp16.github.io/SkillTrack-Employment-Outcome-Tracking/
- **Source code:** https://github.com/karthickp16/SkillTrack-Employment-Outcome-Tracking

The website is hosted using GitHub Pages and can be opened in a web browser.

## Technologies used

- **HTML** – page structure
- **CSS** – layout and styling
- **JavaScript** – application logic, form handling and dashboard updates
- **Google Sheets** – shared demonstration data storage
- **Google Apps Script** – connects the website to the shared Google Sheets data
- **GitHub and GitHub Pages** – source-code management and website hosting

## Features in the current website

1. **Overview Dashboard** – shows trainee totals, employment outcomes, follow-up progress and verification summaries.
2. **Trainee Registration** – registers a trainee and automatically generates a unique trainee ID.
3. **Fixed Training Centre Dropdown** – provides these centre options: Bengaluru North, Bengaluru South, Mysuru, Mangaluru, Hubballi, Belagavi, Tumakuru, Hassan, Davanagere and Kalaburagi.
4. **Trainee Management** – search and filter trainee records by name, ID, employment status and training centre; view or delete a trainee record.
5. **Trainee Profile** – displays the trainee's course, training centre, certification date, contact details and follow-up schedule.
6. **Employment Tracking** – records employment status, company name, job role, monthly salary and whether the job is related to the training.
7. **Follow-up Tracker** – manages three-month and six-month check-ins and records their completion status.
8. **Employer Verification** – uses a selection control to record one of three statuses: Pending, Verified or Unable to confirm.
9. **Student Portal** – allows a trainee to sign in using their unique ID and the shared demonstration password, view their information and submit employment updates.
10. **Impact Analytics** – displays placement rate, average monthly wage, verification coverage, follow-up completion and course-wise outcomes.
11. **Data Export** – allows administrators to export trainee records as CSV or download a JSON backup.

## How the system works

1. The administrator registers a trainee and selects a training centre from the fixed list.
2. SkillTrack generates a unique trainee ID and creates three-month and six-month follow-up records.
3. Employment information can be updated by the administrator or submitted through the Student Portal.
4. The administrator records the employer-verification status after receiving confirmation outside the website.
5. Dashboard and impact analytics summarise the records available in the system.
6. Trainee records and their associated follow-up records can be deleted by the administrator.

## Shared demo data setup

The website is connected to a Google Apps Script web app, which stores shared demonstration data in Google Sheets. The Apps Script source is available at `google-apps-script/Code.gs`.

The deployed website already contains the configured Apps Script web app URL in `index.html`. To configure your own copy:

1. Open [Google Apps Script](https://script.google.com/) and create a project.
2. Copy the contents of `google-apps-script/Code.gs` into the Apps Script editor.
3. Run `setupSkillTrackDatabase` once and approve the required permissions.
4. Deploy the project as a Web App. Set **Execute as** to **Me** and access to **Anyone** for this demonstration.
5. Copy the deployed web app URL ending in `/exec`.
6. Replace the `API_URL` value in `index.html` with your own URL, then commit the change and redeploy the website through GitHub Pages.

## Important limitations and privacy

- This is an academic demonstration prototype, not a production-ready employment or government information system.
- The shared Apps Script endpoint is publicly accessible. Anyone who has the endpoint may be able to read or overwrite the demonstration data.
- The current implementation sends the full application state when saving. Simultaneous edits from different users may overwrite one another; it should not be treated as a reliable multi-user database.
- The common Student Portal password is for demonstration only. It is not secure authentication, and the website does not provide individual password management.
- Employer verification is a manual status record. The system does not directly contact employers or verify information against employer or government databases.
- Follow-up dates and records are managed in the website. Automatic SMS, WhatsApp or email reminders are not implemented.
- Dashboard statistics depend on the information entered and should not be treated as independently verified placement outcomes.
- All sample trainee and employment records are fictional.

**Privacy warning:** Use fictional demonstration data only. Do not enter real trainee names, phone numbers, email addresses, salaries or other personal or confidential information.

## Run locally

1. Clone or download this repository.
2. Open a terminal in the project folder.
3. Run:

   ```bash
   python -m http.server 8080
   ```

4. Open http://localhost:8080 in your browser.

## Deployment

The website is hosted through GitHub Pages. Updates pushed to the configured deployment branch are published through the repository's GitHub Pages workflow.

## Team

**Team Newton** – SkillTrack Employment Outcome Tracking System.
