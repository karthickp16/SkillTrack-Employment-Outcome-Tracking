# SkillTrack – Employment Outcome Tracking System

**Team Newton | Problem Statement P54 | Browser-Based Web Prototype**

SkillTrack is a web-based prototype designed to help skill-development programme administrators track trainees after course completion. It helps organise trainee details, employment updates, follow-ups and verification status so that programme outcomes can be reviewed beyond certificate distribution.

## Live project

- **Website:** https://karthickp16.github.io/SkillTrack-Employment-Outcome-Tracking/
- **Source code:** https://github.com/karthickp16/SkillTrack-Employment-Outcome-Tracking

The website is deployed using **GitHub Pages**. It opens directly in the browser and does not require a login for the demonstration.

## Technologies used

- **HTML** – page structure
- **CSS** – layout and styling
- **JavaScript** – application logic and interactions
- **Browser LocalStorage** – stores prototype data locally in the browser
- **GitHub Pages** – hosts the live website
- **GitHub** – source-code management and version history

## Main features in the current prototype

1. **Overview Dashboard** – displays trainee and employment summary information.
2. **Trainee Management** – view and manage trainee records.
3. **Trainee Registration** – add a trainee and generate a unique trainee ID.
4. **Trainee Profile** – view individual trainee information and recorded updates.
5. **Employment Tracking** – record employment status and related job details.
6. **Follow-up Tracking** – organise three-month and six-month follow-up records.
7. **Verification Tracking** – record the current employer-verification status.
8. **Impact Dashboard** – presents summary indicators calculated from the available records.

## How the system works

1. A trainee is registered and receives a unique ID.
2. The trainee's employment information is recorded and updated.
3. Follow-ups are planned to review the trainee's progress after certification.
4. Verification status is recorded when confirmation is obtained.
5. The dashboard summarises the information available in the system.

## Current implementation and limitations

- This is a **front-end demonstration prototype**.
- Data entered in the website is stored in the browser's LocalStorage.
- Data is local to the browser and does not automatically sync across devices or between users.
- The current website does not have a shared cloud database or user authentication.
- Follow-up records can be managed in the website, but automatic SMS, email or WhatsApp reminders are not implemented.
- Employer verification status is recorded manually after confirmation; the website does not directly contact or authenticate employers.
- The sample records used for demonstration are fictional.

**Privacy note:** Do not enter real trainee, employer or other personal information into the public demonstration website.

## Future enhancements

Possible future improvements include secure cloud database integration, authorised multi-user access, automated follow-up notifications, direct employer-verification workflows and expanded analytics.

## Run locally

1. Clone or download this repository.
2. Open the project folder in a terminal.
3. Start a local server:

   ```bash
   python -m http.server 8080
   ```

4. Open http://localhost:8080 in your browser.

## Deployment

The live website is hosted through GitHub Pages. The repository includes a GitHub Actions deployment workflow.

## Team

**Team Newton** – SkillTrack Employment Outcome Tracking System.
