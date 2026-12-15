# SecondHand Hub — Second-Hand Market Web Application

## Cover information

| Item | Details |
| --- | --- |
| Project title | SecondHand Hub |
| Class / Group | Class C · Group 02 |
| Members and roles | HENH HOUN (Back-end), SUONG SIN (Team Lead / DevOps), SAMBATH Y (Front-end) |
| Follow-up teacher | MENGHEANG PHO |
| Date | 15 December 2026 |

## 1. Introduction

Many students and young buyers look for affordable second-hand items such as clothes, shoes, household items, and electronics, while sellers want an easy way to pass on items they no longer use. However, buying and selling second-hand items often happens across physical shops, social media, or chat apps where item details, seller trust, and search filters are inconsistent.

To understand real user habits, pain points, and expectations around second-hand buying and selling, we conducted an online survey that gathered 12 responses (100% aged 18–22, with 83.3% students and 16.7% company staff). We will continue gathering additional user feedback as we move forward.

This proposal explains the problem we identified from our survey, our project objectives, our proposed solution for Topic C2 (Second-hand Market), our team roles and timeline, key risks and mitigation plans, and why this project is worth building.

## 2. Problem statement

Buyers of second-hand items face unclear item conditions, inaccurate details, and fear of scams, while sellers struggle to reach buyers, set fair prices, and communicate smoothly.

Evidence from our research (12 respondents):
- **91.7%** of respondents have bought second-hand items before, mainly to get lower prices (**83.3%**, 10/12) and save money (**83.3%**, 10/12), especially for clothes and shoes (**100%**, 12/12) and household items (**50%**, 6/12).
- When buying second-hand items, **83.3%** (10/12) worry about undisclosed damage, **75%** (9/12) worry about scams, **58.3%** (7/12) point to inaccurate item information, and **25%** (3/12) report difficulty contacting sellers.
- **91.7%** rate clear photos and item condition before buying at 4 or 5 out of 5 (**50%** at 4/5 and **41.7%** at 5/5), and **100%** (12/12) identify clear, honest item descriptions as key to trusting a second-hand market platform.
- When selling second-hand items, **66.7%** (8/12) find it hard to reach buyers, **66.7%** (8/12) find it hard to set a fair price, **66.7%** (8/12) worry about scams, **50%** (6/12) face communication issues, and **50%** (6/12) find it difficult to enter item details and photos.

Because buyers lack clear condition details and easy seller contact—and sellers struggle to list items clearly and connect with buyers—users waste time browsing scattered channels, hesitate to buy or sell, and miss good deals.

## 3. Objectives

By the code freeze and final presentation in W1, SecondHand Hub will achieve these objectives:

| Objective | How we will check it at the demo |
| --- | --- |
| Sellers can post second-hand items with clear details, condition, and contact info | A seller creates a new item listing and it appears immediately in the marketplace list |
| Buyers can search and filter items easily | A buyer searches by keyword or category/condition and sees matching items quickly |
| Buyers can view item details and contact the seller | A buyer opens an item, checks its condition/details, and views the seller's contact info or inquiry option |
| Sellers and admins can update or manage listings cleanly | A user updates listing status (e.g., available/sold) or removes a listing with API and database persistence |

## 4. Proposed solution

SecondHand Hub is a web application for Topic C2 (Second-hand Market) where sellers can post used items for sale, buyers can search and browse listings with clear condition details, and interested buyers can contact sellers directly.

How it works:
1. A seller posts a second-hand item with title, category, price, condition, honest description/photos, and contact information.
2. Buyers browse and search listings by keyword, category, or condition to find items that fit their budget and needs.
3. A buyer opens an item view to inspect its condition and details and contact the seller to arrange purchase or pickup.
4. Users can update item status or remove sold/outdated items so listings stay accurate.

Technologies we will use:

| Part | Technology |
| --- | --- |
| Front-end | HTML, CSS, JavaScript (ES6+, DOM, fetch, async/await) |
| Back-end API | Node.js with Express (REST API: GET, POST, PUT, DELETE) |
| Database | MySQL (with `.sql` export and sample data; or MongoDB `.json` export if switched) |
| API testing | Postman (exported to `docs/api-collection.json`) |
| Teamwork | GitHub repositories and GitHub Projects board |
| Hosting (DevOps bonus, if time allows) | Ubuntu server / hosting with domain, subdomain, and 3 instances |

Options we compared:

| Option | Good points | Weak points |
| --- | --- | --- |
| Option A: General social media / chat groups | Easy to post quickly; already used by many people | Posts get buried fast; weak search/filtering; hard to compare item condition and trust sellers |
| Option B: Large existing commercial marketplaces | Large audience and built-in features | Cluttered with ads/commercial listings; less tailored to a focused campus/community second-hand flow |
| Option C: Our custom Second-hand Market web app (our choice) | Focused on posting, searching, and contacting sellers; clear item condition fields; fits project scope and learning goals | Requires building, testing, and connecting front-end, API, and database within schedule |

We chose Option C because **75%** of our survey respondents indicated they would use or likely use a dedicated second-hand market website, and it lets us build a focused solution while practicing JavaScript, a Node.js + Express REST API, database storage, and API testing.

## 5. Team roles and timeline

Team roles:

| Member | Role | Main responsibilities |
| --- | --- | --- |
| HENH HOUN | Back-end | Node.js + Express REST API, database design and connection, data validation, API collection & DB export |
| SUONG SIN | Team Lead / DevOps | Task board and schedule tracking, PR coordination, submission checklist before code freeze, deployment/hosting setup (if applicable) |
| SAMBATH Y | Front-end | HTML, CSS, JavaScript (ES6+, DOM) UI pages, `fetch` / `async/await` API integration |

All members write code, commit on feature branches via pull requests, test/verify features, and participate in the final presentation. We never commit real `.env` files, passwords, or API keys—only `.env.example`.

Timeline (working sessions on Mondays and Thursdays, 1:00 PM – 5:00 PM):

| Stage / Week | Main work | Result at the end of the stage |
| --- | --- | --- |
| Proposal & Setup (Mon 14 Dec – Thu 17 Dec) | Form Group 02, set up repos and board, conduct survey (12 responses collected), write `docs/proposal.md`, PR review, follow-up 1 | Proposal completed and approved; repos and board organized |
| Build (Mon 21 Dec – Thu 24 Dec) | Design database, build core Node.js/Express API routes, build front-end pages, connect UI to API, follow-up 2 | Core API and front-end pages working with database persistence |
| Test & Deploy (Mon 28 Dec – Thu 31 Dec) | Finish remaining features, test all API routes in Postman, export `docs/api-collection.json` and DB dump, optional DevOps hosting, follow-up 3 | Complete working app, tested API collection, DB export, and deployment if ready |
| Final Presentation (W1) | Fix final bugs, submit all required links before code freeze in W1, prepare slides (max 10 slides), rehearse 5-minute parts, live demo and Q&A | All required links submitted before code freeze; final presentation and live demo delivered |

## 6. Risks

| Risk | Likelihood | Our plan |
| --- | --- | --- |
| Schedule tightness (limited project sessions per week) | Medium | Keep scope focused on core C2 features (post, search, view details, contact seller) and track tasks on the board |
| API, database, or CORS issues during integration | Medium | Test every REST route in Postman first and enable/verify CORS before connecting UI |
| Git merge conflicts or uneven commits | Low | Use feature branches, pull requests with teammate review, and assign clear tasks so everyone commits |
| Missing code freeze or exposing secrets | Low | Track the submission checklist early before W1 code freeze; keep real `.env` in `.gitignore` and use `.env.example` |
| Live demo issue during final presentation | Low | Prepare clean test data, test before presenting, and record a backup demo video |

## 7. Conclusion

Second-hand buying and selling is common among young users who want to save money, yet unclear item details, trust concerns, and scattered listings create friction for both buyers and sellers. Our web application gives users a clean place to post items, search easily, inspect item details, and contact sellers.

Expected benefits:
- Buyers can find affordable second-hand items faster with clearer condition details and seller contact options.
- Sellers can list items more clearly and connect with interested buyers without clutter.
- Our team builds practical full-stack JavaScript skills across front-end, Node.js API, database, GitHub collaboration, and optional DevOps deployment.

Building a focused, reliable second-hand market app is practical to finish on time and directly addresses real user needs.
