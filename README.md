# AI Engineer Learning Tracker

A small React app for the 13-week AI Engineer learning plan. Each account has its own calendar start date and 91-day schedule with 78 study days, 13 Sunday rest days, and 195 planned study hours. New accounts default to 10 December 2026.

## What it does

- Shows a daily plan, learning resource, and two checkable activities.
- Tracks completed hours and weekly activity in a dashboard.
- Uses green for easy, orange for moderate, and red for extremely important tasks. Every color also has a text label.
- Unlocks a short knowledge check after the day's core task is checked off.
- Provides account registration and sign-in, with passwords securely hashed by PHP and progress saved per account in MySQL.
- Lets each learner choose a plan start date at registration and change it later from the dashboard's top bar.
- Includes an administrator account area for creating and managing users and reviewing their weekly progress.
- Exports and imports progress backups as JSON files.
- Moves unfinished tasks to the next study day, with catch-up check-offs connected to their original tasks and quizzes.
- Tracks the final document-assistant capstone through six milestones and 18 deliverables.
- Provides a weekly review with completed tasks, study hours, quiz scores, and next actions.
- Includes a 13-week schedule view and a list of unlocked knowledge checks.

## Requirements

- Node.js and npm
- XAMPP with Apache and MySQL enabled for the account system
- VS Code (optional, for editing)

## Open in VS Code

1. Open the `ai-engineer-tracker` folder in VS Code.
2. Open **Terminal → New Terminal**.
3. Run `npm install` once to install React and Vite.
4. Run `npm run dev` to preview the app while editing. Open the local address printed in the terminal.
5. Run `npm run build` when you want a copy for XAMPP. Vite writes the static site to the `dist` folder.

## Put it on XAMPP localhost

1. Start **Apache** and **MySQL** in the XAMPP Control Panel.
2. In File Explorer, open `C:\xampp\htdocs`. Create a folder named `ai-engineer-tracker`.
3. Copy the **contents** of this project's `dist` folder into `C:\xampp\htdocs\ai-engineer-tracker` (the `index.html` file should be directly inside that folder).
4. Copy `api.php` and `config.php` from this project into that same XAMPP folder. The API creates its `ai_engineer_tracker` database and tables the first time it connects. If your MySQL root user has a password, create `config.local.php` beside `config.php` with `<?php define('DB_PASS', 'your-password');`.
5. Open `http://localhost/ai-engineer-tracker/` in your browser. Register a learner account, or log in to the admin area with `Admin@gmail.com` and the temporary password `admin123`. The admin account must set a new password immediately at first login.

The admin area lists learner accounts, activity completion, quiz and capstone progress, and week-by-week tracking. Admins can set a learner's start date when creating an account. Learners can adjust the date later; their check-offs, quizzes, and rescheduled tasks move with the corresponding plan days. Admins can also create accounts (the user changes the temporary password at first login), reset a user's password (the user must change it next login), or delete a user and their saved progress.

Do not double-click `dist\index.html` to open it as a `file://` page. The built app and PHP account API must be served over HTTP. For a development preview, first build/copy the app and PHP API into XAMPP, keep Apache and MySQL running, then run `npm run dev` and open `http://localhost:5173/`; Vite forwards API requests to the XAMPP app folder.

After changing source files, run `npm run build` again and replace the files in the XAMPP folder with the new `dist` contents. Copy `api.php` and `config.php` again if they changed; keep `config.local.php` in place because it contains your local database settings.

### If the browser page is blank

- Check that you opened the `http://localhost/...` address, not a `file:///.../index.html` path.
- Confirm that `C:\xampp\htdocs\ai-engineer-tracker\index.html` and its sibling `assets` folder both exist. Copy the contents of `dist`, not only the `index.html` file.
- In VS Code, run `npm run dev` and open the local URL it prints. If this also shows a blank page, open the browser developer console (`F12` → **Console**) and look for the first red error.

## Saving progress

Account progress is saved in the local XAMPP MySQL database and follows the account between browsers using that server. Keep **MySQL** running while using the app. Use **Export backup** in the top bar for a portable copy, and **Import backup** to replace the current account's progress. Existing browser-only progress can be copied into an account the first time you log in if the app finds it.

## Project files

```text
ai-engineer-tracker/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── styles.css
    └── data/
        ├── schedule.js
        └── quizzes.js
```
