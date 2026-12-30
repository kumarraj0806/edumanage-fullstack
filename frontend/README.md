> **Week 4:** This is the historical standalone Week 2 README, retained for reference. For the current integrated application, follow the [root README](../README.md). Older screenshots and Postman files in this subdirectory describe the previous task.


<div align="center">

<img src="public/favicon.svg" width="85" alt="EduManage Logo" />

# EduManage

### Student Registration & Management System

A responsive React application for managing student records,
simplifying registrations and visualizing academic statistics.

![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)

![Tests](https://img.shields.io/badge/Tests-200_Passed-16a34a?style=flat-square)
![Lint](https://img.shields.io/badge/Lint-0_Errors-16a34a?style=flat-square)
![Performance](https://img.shields.io/badge/Lighthouse-100-16a34a?style=flat-square)
![Status](https://img.shields.io/badge/Status-Completed-2563eb?style=flat-square)

**CODOMAX | Full Stack Development Internship | Task 02**

[Overview](#overview) ·
[Features](#features) ·
[Screenshots](#screenshots) ·
[Installation](#installation) ·
[Testing](#testing)

</div>

---

## Overview

EduManage is a student registration and management application
developed using React and Vite as part of the CODOMAX Full Stack
Development Internship.

The application provides a centralized interface for registering,
viewing, searching, filtering, editing and deleting student records.

It combines reusable React components, custom hooks, client-side
validation, browser-based data persistence and responsive design
to deliver an intuitive student management experience.

## Features

### Student Registration

- Personal and academic information collection
- Required field validation
- Email and phone number validation
- Date of birth validation
- Duplicate email and roll number prevention
- Form reset functionality
- Real-time validation feedback

### Student Management

- Complete Create, Read, Update and Delete operations
- Student records displayed in a structured table
- Reusable student editing modal
- Delete confirmation dialog
- Unique student identifiers
- Registration and modification timestamps

### Search and Filtering

- Real-time, case-insensitive search
- Search by student name, roll number or email
- Department-based filtering
- Academic year filtering
- Section-based filtering
- Combined search and filter operations
- Clear filters and empty-state handling

### Dashboard and Analytics

- Total registered students
- New registrations within the last seven days
- Total represented departments
- Total represented academic years
- Department distribution charts
- Academic year distribution charts
- Recent student registrations
- Statistics updated automatically after record changes

### Data Persistence

- Browser localStorage integration
- Student records retained after page refresh
- Stored data structure validation
- Duplicate record detection
- Storage failure handling
- Notifications for unsuccessful persistence

### User Experience

- Responsive desktop, tablet and mobile layouts
- Glass-style dashboard cards
- Collapsible desktop sidebar
- Mobile navigation drawer
- Smooth page transitions
- Interactive buttons and hover effects
- Toast notifications
- Keyboard-accessible navigation
- Reduced-motion support
- Custom 404 page

---

## Screenshots

### Desktop Interface

#### Dashboard

Displays registration statistics, department distribution,
academic year analytics and recent registrations.

<img src="docs/screenshots/dashboard.png" alt="EduManage Dashboard" width="100%" />

#### Student Registration

Structured registration form with personal and academic
information sections.

<img src="docs/screenshots/registration.png" alt="Student Registration Form" width="100%" />

#### Student Management

Student records with real-time search, filtering and
management functionality.

<img src="docs/screenshots/students.png" alt="Student Management Page" width="100%" />

### Mobile Interface

<table>
  <tr>
    <th>Dashboard</th>
    <th>Registration</th>
    <th>Manage Students</th>
  </tr>
  <tr>
    <td valign="top">
      <img src="docs/screenshots/mobile-dashboard.png" alt="Mobile Dashboard" width="240" />
    </td>
    <td valign="top">
      <img src="docs/screenshots/mobile-registration.png" alt="Mobile Registration" width="240" />
    </td>
    <td valign="top">
      <img src="docs/screenshots/mobile-students.png" alt="Mobile Student Management" width="240" />
    </td>
  </tr>
</table>

---

## Technology Stack

| Technology | Purpose |
|---|---|
| React 19 | Component-based user interface |
| Vite 8 | Development server and production build |
| JavaScript ES6+ | Application logic |
| CSS3 | Styling, responsiveness and animations |
| React Router | Client-side navigation |
| Lucide React | Interface icons |
| localStorage | Browser-based data persistence |
| Node.js Test Runner | Automated testing |
| Oxlint | Static code analysis |
| Git and GitHub | Version control |

---

## Application Architecture

```mermaid
flowchart TD
    A[User Interface] --> B[React Pages]
    B --> C[Reusable Components]
    C --> D[Custom Hooks]
    D --> E[Validation and Utilities]
    D --> F[Student State]
    F --> G[Browser localStorage]
    F --> H[Dashboard Analytics]
    F --> I[Student Records]
    D --> J[Toast Notifications]
```

The application separates presentation, state management,
validation and persistence into independent modules to improve
maintainability and component reusability.

## Project Structure

```text
student-management/
├── docs/
│   └── screenshots/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/
│   ├── components/
│   ├── hooks/
│   │   ├── useStudents.js
│   │   └── useToast.js
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── RegisterStudent.jsx
│   │   ├── Students.jsx
│   │   └── NotFound.jsx
│   ├── styles/
│   ├── utils/
│   │   ├── dashboardStats.js
│   │   ├── generateId.js
│   │   ├── storage.js
│   │   ├── studentFilters.js
│   │   └── validation.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── tests/
│   ├── dashboardStats.test.js
│   ├── generateId.test.js
│   ├── setup.test.js
│   ├── storage.test.js
│   ├── studentFilters.test.js
│   └── validation.test.js
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

### Architecture Highlights

| Category | Count |
|---|---:|
| Reusable React components | 17 |
| Application pages | 4 |
| Custom hooks | 2 |
| Utility modules | 5 |
| Dedicated stylesheets | 16 |
| Automated test files | 6 |
| Automated tests | 200 |

---

## Installation

### Prerequisites

- Node.js 24 recommended
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/kumarraj0806/Student-Management-System.git
```

### 2. Navigate to the project directory

```bash
cd Student-Management-System
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in the terminal.

The default development URL is:

```text
http://localhost:5173
```

### Production Build

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

---

## Available Commands

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Generate the production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run static code analysis |
| `npm test` | Execute automated tests |
| `npm run test:watch` | Run tests in watch mode |

---

## Testing

EduManage includes 200 automated tests implemented using
the built-in Node.js test runner.

### Test Coverage Areas

| Module | Tests |
|---|---:|
| Test environment | 3 |
| Student validation | 57 |
| Search and filtering | 41 |
| Dashboard statistics | 41 |
| Storage and error handling | 52 |
| Unique ID generation | 6 |
| **Total** | **200** |

### Run Automated Tests

```bash
npm test
```

### Recorded Test Results

| Metric | Result |
|---|---:|
| Total tests | 200 |
| Passed | 200 |
| Failed | 0 |
| Pass rate | 100% |
| Lint warnings | 0 |
| Lint errors | 0 |
| Production build | Successful |

Manual regression testing was also performed during development
for registration, student management, navigation and responsive
layouts.

---

## Performance and Accessibility

Lighthouse audits were performed on the local production preview.

| Metric | Desktop | Mobile |
|---|---:|---:|
| Performance | 100 | 100 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 91 | 91 |

These scores represent the audited page and testing environment
at the time of evaluation. They do not imply complete accessibility
compliance across every application page.

---

## Development Workflow

The project was developed incrementally using Git version control.

1. Project initialization
2. Reusable component architecture
3. Dashboard and navigation
4. Student registration
5. Form validation
6. Student records display
7. Search and filtering
8. Student editing
9. Student deletion
10. Persistent browser storage
11. Dashboard analytics
12. Responsive UI and animations
13. Automated testing and reliability improvements
14. Project documentation

Each development phase was committed separately to maintain
a structured and traceable project history.

---

## Current Limitations

- The application is frontend-based and does not require a backend.
- Student records are stored locally in the browser.
- Data is not synchronized across devices or browser profiles.
- The administrator interface is a UI representation, not an
  authenticated user account.
- Browser storage is not encrypted and should not be used for
  sensitive institutional student records.
- The application is intended to run locally and is not deployed.

## Future Enhancements

- REST API and backend integration
- Database-backed student records
- Secure authentication and authorization
- Role-based access control
- CSV and Excel import/export
- Attendance management
- Academic performance tracking
- Advanced analytics and reporting

---

## Internship Information

| Detail | Information |
|---|---|
| Organization | CODOMAX |
| Internship Domain | Full Stack Development |
| Task | Task 02 |
| Project | Student Registration & Management System |
| Application Name | EduManage |
| Project Type | React Frontend Application |
| Status | Completed |

---

## Developer

### Taddi Kumar Raj

B.Tech — Computer Science and Engineering (AI & ML)

Interested in software development, artificial intelligence,
machine learning and building practical applications.

[![GitHub](https://img.shields.io/badge/GitHub-kumarraj0806-181717?style=flat-square&logo=github)](https://github.com/kumarraj0806)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Kumar_Raj-0A66C2?style=flat-square&logo=linkedin)](https://www.linkedin.com/in/kumarraj0806/)

---

<div align="center">

**EduManage — Simplifying Student Management**

Developed as part of the CODOMAX Full Stack Development Internship.

</div>
