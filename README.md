# EduManage — Full Stack Student Management System

**CODOMAX Full Stack Development Internship · Week 4**

EduManage combines the Week 2 React student management UI with the Week 3 Express/MySQL REST API. Student records are now saved in a dedicated SQL database rather than the browser.

## Features

- Register, view, update and delete students, with duplicate email/roll-number protection.
- Database-backed search by name, roll number, email or phone; department, academic year and section filters.
- Dashboard with registration metrics, department distribution, year distribution and recent registrations.
- Responsive layout, form validation, confirmation dialogs, loading indicators, server error handling and success notifications.
- Parameterized SQL, constrained CRUD database account, a separate database, and ignored environment files.

## Architecture

```text
React + Vite (frontend)
       │  /api/students JSON requests
       ▼
Node.js + Express (backend)
       │  parameterized mysql2 queries
       ▼
MySQL 8.0 — student_management_fullstack.students
```

In production, Express serves the built React application and the REST API on a single port. During development, Vite proxies `/api` requests to Express.

## Quick start — Windows (existing Task 2/3 setup)

1. Extract this project into a **new folder** under `CODOMAX\Task-4`, leaving your previous project intact.
2. Stop any old server occupying port 5000 (press Ctrl+C in that terminal).
3. Open this extracted project in VS Code. In the terminal, run:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\Setup-Windows.ps1
```

The setup script looks for the existing Task 3 or Task 4 `backend\.env`, copies it locally without displaying the password, configures the separate database, checks the MySQL schema, installs dependencies, builds React, runs a database integration test, and starts the app. If it needs to create the database or fix permissions, MySQL asks for the root password in the terminal. Never share that password in chat or commit it to Git.

Open **http://127.0.0.1:5000** after the server starts. For later launches:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\Run-Windows.ps1
```

The application uses real database storage. There is no automatic migration of Task 2 browser records or Task 3 records. Both remain untouched.

## Manual setup / fresh machines

Requirements: Node.js 24, npm and MySQL 8.0. In a MySQL client as an administrative user, execute `backend/database/schema.sql`. Create an application account if it does not exist (choose your own strong password locally), and grant the minimum permissions:

```sql
CREATE USER IF NOT EXISTS 'student_app'@'localhost' IDENTIFIED BY 'replace_with_a_strong_password';
GRANT SELECT, INSERT, UPDATE, DELETE
ON student_management_fullstack.*
TO 'student_app'@'localhost';
```

Copy `backend/.env.example` to `backend/.env` and enter the matching local password. If `student_app` already exists, use its existing password — the CREATE USER IF NOT EXISTS does not reset it.

```bash
cd backend
npm ci
node utils/checkDb.js
cd ../frontend
npm ci
npm run build
cd ../backend
npm start
```

For separate frontend development, run `npm run dev` in the backend and in the frontend in two terminals. Visit Vite's local URL. By default the proxy expects backend port 5000.

## REST API

| Method | Route | Purpose |
| --- | --- | --- |
| GET | /api/health | Server and database status |
| POST | /api/students | Register a student |
| GET | /api/students | Read all student records |
| GET | /api/students?search=demo | Search |
| GET | /api/students?department=CSE&year=3&section=A | Combined filters |
| GET | /api/students/:id | Retrieve a student |
| PUT | /api/students/:id | Update |
| DELETE | /api/students/:id | Delete |

POST and PUT accept the same fields:

```json
{
  "roll_number": "DEMO207",
  "name": "Example Student",
  "email": "student207@example.invalid",
  "phone": "9000000207",
  "date_of_birth": "2005-06-12",
  "gender": "Other",
  "address": "Synthetic demonstration address",
  "department": "CSE (AI & ML)",
  "year": 3,
  "section": "A"
}
```

Address is optional. All other fields are required by the application's shared validation rules. SQL preserves unique email and roll number, server-generated ID, and created/updated timestamps. A 400 response includes validation errors; 404 indicates a missing student; 409 indicates duplicate roll number or email.

For manual API testing import the **Week4-EduManage.postman_collection.json** collection in the `backend/postman` directory. Run its requests in order on an isolated demo database; it creates a synthetic record and deletes only that record.

## Test commands

```bash
cd frontend
npm run lint
npm test
npm run build
cd ../backend
npm test
npm run test:integration
```

The integration test needs a running, configured SQL database; it creates a unique synthetic record and cleans it up afterward. The CI workflow in `.github/workflows/ci.yml` provisions an isolated MySQL 8.0 service and runs the checks when pushed to GitHub.

## Optional demo records

With the backend configured:

```bash
cd backend
npm run demo:seed
```

This inserts six fictional example records without overwriting existing rows. Use fictitious records for screenshots and any shared demonstration.

## Deployment

The production application is already configured for a single process, and Docker deployment files are included. On a machine with Docker and Compose, copy the root `.env.example` to the root `.env`, set unique application and root database passwords, then run:

```bash
docker compose up -d --build
```

Open http://127.0.0.1:5000. The MySQL container is not exposed to the host and its persistent volume survives restarts. This Docker configuration is deployment-ready but has not been executed in the development environment.

For a **public or remotely shared demo**, deploy the Docker application and a MySQL database on a hosting account you control. Use a persistent database, HTTPS, and set both `DEMO_USERNAME` and `DEMO_PASSWORD` to protect the demo (HTTP Basic authentication over HTTPS). Set `DB_SSL=true` and the appropriate CA when using a TLS-enabled remote MySQL database. Do not upload real student information to a public demo. The project is a coursework prototype, not a production student-information system with institutional authentication/RBAC.

GitHub Pages alone cannot host the dynamic Node/MySQL application. Do not mark the public deployment complete until you have tested the actual URL.

## Verification evidence

See [Week 4 test results](docs/TEST_RESULTS.md) for the actual checks, test environment and current screenshots. The optional browser smoke test is available in `scripts/browser_smoke_test.py`.

## Project structure

```text
student-management-system-complete/
├── frontend/                 React UI, components, API service, tests
├── backend/                  Express API, validation, MySQL schema, tests
├── docs/                     Week 4 documentation and test evidence
├── .github/workflows/ci.yml   Automated MySQL CI checks
├── Setup-Windows.ps1          One-time setup and launch
├── Run-Windows.ps1            Start after setup
├── Dockerfile                Production image
├── compose.yaml              App + MySQL deployment
└── README.md
```

The older Week 2 and Week 3 subproject READMEs, screenshots, unit tests and legacy utilities have been retained as historical source references. The Week 4 app uses `frontend/src/services/studentApi.js`, not browser storage or locally generated student IDs.

## Credits

Built on the existing Week 2 [Student Management System](https://github.com/kumarraj0806/Student-Management-System) and Week 3 [Student Management REST API](https://github.com/kumarraj0806/student-management-api) projects by Kumar Raj; extended into a full-stack coursework application with ChatGPT assistance.
