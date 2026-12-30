# Week 4 verification report

**Date:** 30 December 2026

## Tested development environment

- Node.js 24.24.0; npm 11.21.3.
- React/Vite and Express installed from the original projects' lockfiles.
- A private, isolated MariaDB 11.8.9 SQL server was used for the development integration and browser tests; the mysql2 driver and the supplied MySQL-compatible schema were used. A MySQL 8.0 CI workflow is provided for subsequent verification on the target database engine.
- Chromium headless browser, desktop viewport 1440 × 1000 and mobile viewport 390 × 844.

## Results

| Check | Result |
| --- | --- |
| Frontend production build | Passed |
| Frontend lint | Passed (latest run reported no warnings) |
| Frontend unit tests | 204 passed, 0 failed (including inherited pure logic and legacy utility tests) |
| Backend validation unit tests | 14 passed, 0 failed |
| Live SQL REST API | 9 passed, 0 failed (parent suite and 8 subtests) |
| Browser smoke test | Passed |
| Browser JavaScript errors | None observed |
| Mobile dashboard page width | Passed, no page-level horizontal overflow |

The SQL test exercised server/database health, invalid input, persistent registration of all fields, duplicate rejection, lookup by ID and direct database inspection, combined search and filters, updating and deleting a record, unchanged updates, missing records and invalid IDs. The test fixture was cleaned up.

The actual browser test used the production React build served by Express. It submitted an empty form and verified validation, registered a fictional record, refreshed to confirm persistence, applied search and department filters, edited the record, refreshed a second time, deleted it, refreshed again and checked the corresponding API result. The mobile dashboard was checked at a narrow viewport.

## Evidence

Screenshots in [screenshots/](screenshots/) were captured during the actual production-build browser run from synthetic demo records:

1. [Dashboard](screenshots/01-dashboard.png)
2. [Registration form](screenshots/02-register-student.png)
3. [Student table](screenshots/03-student-records.png)
4. [Server-side search and filter](screenshots/04-search-filter.png)
5. [Edit record](screenshots/05-edit-student.png)
6. [Delete confirmation](screenshots/06-delete-confirmation.png)
7. [Mobile dashboard](screenshots/07-mobile-dashboard.png)

## Remaining environment-specific verification

Windows PowerShell setup scripts, Docker Compose deployment, the target Windows MySQL 8.0 instance, GitHub Actions execution and public hosting have not been run in this development environment. The Windows setup script runs the SQL integration test against the user's configured database before starting the application. The CI configuration repeats the checks on MySQL 8.0 after the repository is published.
