# Start here — Raj

Your Week 4 source code is ready for setup.

## 1. Extract

Extract the ZIP into:
`C:\Users\raj\OneDrive\Desktop\CODOMAX\Task-4`

It creates a **student-management-system-complete** folder. Do not overwrite the old task folder.

## 2. Run just one command

Stop your previous Node/Vite servers using Ctrl+C, open the extracted folder in VS Code, and open PowerShell Terminal. Run:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\Setup-Windows.ps1
```

If MySQL asks for a root password, type it in your terminal (it will not display while typing). Never send it in chat.

## 3. Open the app

Visit http://127.0.0.1:5000 once the terminal reports that EduManage is available. Keep the terminal open.

To populate the dashboard with optional fictional demo records, open another terminal in this folder:

```powershell
cd backend
npm run demo:seed
```

## 4. Submit

Read `docs/SUBMISSION.md` for the GitHub/LinkedIn checklist. GitHub authentication, public hosting and submission to CODOMAX require your account and have not been performed on your behalf.

If setup fails, send only the terminal error message (not your .env file or password).
