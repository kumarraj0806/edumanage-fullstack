# Week 4 submission checklist

## Run and verify first

Run `Setup-Windows.ps1` from the root of this project and open the app. Register a fictional student, search by their name, edit their academic year, refresh the page, and delete the record. The built-in test command also verifies the database API.

## GitHub

Create a new empty GitHub repository called `edumanage-fullstack` (or choose your own name). Do not initialize it with a README, license or .gitignore. In PowerShell at the project root, execute:

```powershell
git init
git add .
git status
git commit -m "Build integrated EduManage full stack student management system"
git branch -M main
git remote add origin https://github.com/kumarraj0806/edumanage-fullstack.git
git push -u origin main
```

If your new repository has another name, replace the URL accordingly. Before committing, verify neither `backend/.env` nor root `.env` is staged. A credential sign-in may be required. The CI workflow should run automatically; inspect its actual result.

Suggested repository description:

> React, Express and MySQL student management system with persistent CRUD, server-side search, filters, validation, analytics and responsive UI.

## Deployment

Use the production build locally or deploy the Docker application and MySQL database to a hosting account you control, as described in the README. Do not submit a localhost URL as a public live demo. If deployment is pending, clearly label it as pending rather than claiming the project is hosted.

## LinkedIn draft (edit after verifying your own run)

Completed Week 4 of my Full Stack Development internship at CODOMAX!

EduManage is a full-stack Student Management System built with React.js, Node.js, Express.js and MySQL. For this final assignment, I combined my Week 2 frontend and Week 3 REST API into a database-backed application.

Features include student registration and management, CRUD operations, server-side search and filters, form validation, dashboard analytics and a responsive interface. I also included automated tests and deployment configuration.

This project helped me understand how frontend components communicate with REST APIs and how data is stored persistently in MySQL.

GitHub: [insert actual Week 4 repository URL]
Live demo: [insert deployed URL if available; otherwise omit this line]

#CODOMAX #FullStackDevelopment #ReactJS #NodeJS #ExpressJS #MySQL #WebDevelopment #Internship

## Internship portal

- Submit the verified GitHub and LinkedIn URLs.
- Verify all four weeks have been accepted in the portal.
- Open the Certificate tab to check for your completion certificate and Letter of Recommendation.
- Do not claim either document until it is actually available.
