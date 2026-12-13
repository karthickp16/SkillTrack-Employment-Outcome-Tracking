# SkillTrack – Employment Outcome Tracking System

**Team Newton | Rapid Prototyping for Engineering | Problem Statement P54**

SkillTrack is a proposed platform for following trainees after certification, recording employment outcomes, identifying skill gaps, and helping programme administrators understand the impact of skill-development initiatives.

## Problem
Training programmes can record course completion and certificates, but often lack consistent information about what happens afterwards: whether trainees find work, whether the work matches their training, their reported wages, and whether they remain employed.

## Proposed solution
SkillTrack brings four key functions together:
- Consent-based trainee profiles with unique trainee IDs.
- Planned employment check-ins at 3 and 6 months.
- Recording of employer verification status.
- Programme-level outcome and impact analytics.

## Prototype links
- **Figma design and clickable prototype:** https://www.figma.com/design/rYKhJJhyuxVWsArUqXoWc2/
- **PowerPoint idea pitch:** see the presentation source shared by Team Newton (upload of the original PPTX is still pending).
- **Database workbook:** [SkillTrack_Database.xlsx](Database/SkillTrack_Database.xlsx)

## Repository structure
```
SkillTrack-Employment-Outcome-Tracking/
├── README.md
├── Database/
│   └── SkillTrack_Database.xlsx
└── Documentation/
    ├── PROJECT_OVERVIEW.md
    └── PRESENTATION_OUTLINE.md
```

## Database structure
The workbook contains four worksheets:
1. **Trainees** – trainee ID, name, consent, course, training centre, and certification date.
2. **EmploymentUpdates** – check-in period, employment status, company, role, monthly salary, job relevance, and update date.
3. **FollowUps** – planned check-in dates, follow-up status, and notes.
4. **EmployerVerification** – employer details, verification status, and verification date.

The same `Trainee_ID` links a trainee's information across the related worksheets.

## Current implementation status
This repository documents a **prototype**, not a production application. The Figma screens demonstrate the intended user experience and navigation. The Excel workbook demonstrates the proposed data structure using fictional sample records. Figma and Excel are not yet connected to a live backend.

Automatic notifications, live employer verification, real-time analytics, and AI-based skill-gap analysis are future development possibilities, not completed features.

## Sample-data and privacy note
The workbook contains fictional demonstration records and placeholder contact values. Do not replace them with personal or employer information unless the project has appropriate consent and access controls.

## Team
**Team Newton**
