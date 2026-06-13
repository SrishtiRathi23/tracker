# Tracker Coverage

This file maps the current Questify Tracker build against the 4 uploaded tracker sources after the completion pass.

Status meanings:
- `Complete`: the workbook area has a dedicated page or section, persisted local data, add/edit/delete flows, search or filter support where relevant, and direct links where the source data contains them.

## AI_Engineer_Master_Tracker

| Excel file name | Sheet name | Website page/section | Data model used | Add/edit/delete supported? | Status |
| --- | --- | --- | --- | --- | --- |
| AI_Engineer_Master_Tracker | HOME | `/ai-engineer` | derived summary from roadmap, daily logs, reviews, phases, offers, career links | Yes | Complete |
| AI_Engineer_Master_Tracker | DAILY LOG | `/ai-engineer` primary CRUD, `/daily` task companion view | `Task`, `DailyLog` | Yes | Complete |
| AI_Engineer_Master_Tracker | ROADMAP | `/ai-engineer` | `AIRoadmapTopic` | Yes | Complete |
| AI_Engineer_Master_Tracker | DSA | `/dsa` | `DSAProblem` | Yes | Complete |
| AI_Engineer_Master_Tracker | PROJECTS | `/projects` | `Project` | Yes | Complete |
| AI_Engineer_Master_Tracker | WEEKLY REVIEW | `/ai-engineer` primary CRUD, `/reports` summary view | `WeeklyReviewItem` plus derived summaries | Yes | Complete |
| AI_Engineer_Master_Tracker | APPLICATIONS | `/career` | `Application` | Yes | Complete |
| AI_Engineer_Master_Tracker | MOCK INTERVIEWS | `/mock-interview` | `MockInterview` | Yes | Complete |
| AI_Engineer_Master_Tracker | REVISION | `/revision` | `RevisionItem` | Yes | Complete |
| AI_Engineer_Master_Tracker | NETWORKING | `/career`, `/social-coding`, `/resources/linkedin-community` | `NetworkingContact`, `SocialActivity`, `ResourceItem` | Yes | Complete |
| AI_Engineer_Master_Tracker | OFFER FRAMEWORK | `/ai-engineer` | `OfferFrameworkEntry` | Yes | Complete |
| AI_Engineer_Master_Tracker | MIN MODE | `/settings`, dashboard | `AppSettings` | Yes | Complete |
| AI_Engineer_Master_Tracker | SYSTEM GUIDE | `/ai-engineer` | derived content | Yes | Complete |

## Srishti_Learning_Tracker

| Excel file name | Sheet name | Website page/section | Data model used | Add/edit/delete supported? | Status |
| --- | --- | --- | --- | --- | --- |
| Srishti_Learning_Tracker | Dashboard | `/learning` | `LearningTopic` | Yes | Complete |
| Srishti_Learning_Tracker | Phase 1 - Python Core | `/learning` | `LearningTopic` | Yes | Complete |
| Srishti_Learning_Tracker | Phase 2 - Intermediate | `/learning` | `LearningTopic` | Yes | Complete |
| Srishti_Learning_Tracker | Phase 3 - Libraries | `/learning` | `LearningTopic` | Yes | Complete |
| Srishti_Learning_Tracker | AI Engineer Track | `/learning`, `/ai-engineer` | `LearningTopic`, `AIRoadmapTopic` | Yes | Complete |
| Srishti_Learning_Tracker | Data Analyst Track | `/learning` | `LearningTopic` | Yes | Complete |
| Srishti_Learning_Tracker | ML Engineer Track | `/learning` | `LearningTopic` | Yes | Complete |
| Srishti_Learning_Tracker | DSA Tracker | `/dsa` | `DSAProblem` | Yes | Complete |
| Srishti_Learning_Tracker | Job Applications | `/career` | `Application` | Yes | Complete |
| Srishti_Learning_Tracker | Daily Log | `/ai-engineer` primary CRUD, `/daily` and `/reports` companion views | `DailyLog` | Yes | Complete |

## workout_tracker

| Excel file name | Sheet name | Website page/section | Data model used | Add/edit/delete supported? | Status |
| --- | --- | --- | --- | --- | --- |
| workout_tracker | workout_tracker | `/fitness` | `WorkoutLog`, `UserStats` | Yes | Complete |

## Srishti Rathi tracker

| Excel file name | Sheet name | Website page/section | Data model used | Add/edit/delete supported? | Status |
| --- | --- | --- | --- | --- | --- |
| Srishti Rathi tracker | skills learn | `/resources/skills-to-learn` | `ResourceItem` | Yes | Complete |
| Srishti Rathi tracker | DSA | `/dsa` | `DSAProblem` | Yes | Complete |
| Srishti Rathi tracker | PYTHON | `/learning` | `LearningTopic` | Yes | Complete |
| Srishti Rathi tracker | internships applied | `/resources/internship-opportunities`, `/career` | `ResourceItem`, `Application` | Yes | Complete |
| Srishti Rathi tracker | certification courses | `/resources/certification-courses` | `ResourceItem` | Yes | Complete |
| Srishti Rathi tracker | linkedin | `/social-coding`, `/resources/linkedin-community` | `SocialActivity`, `ResourceItem`, `NetworkingContact` | Yes | Complete |
| Srishti Rathi tracker | hackathons | `/resources/hackathons` | `ResourceItem` | Yes | Complete |
| Srishti Rathi tracker | projects | `/projects` | `Project` | Yes | Complete |
