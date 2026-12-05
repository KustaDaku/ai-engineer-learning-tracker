# AI Engineer Learning Tracker

A personal learning-planner web app with separate AI Engineer, Python, React, TypeScript, Cybersecurity Fundamentals, and C# course plans. Each course has its own daily lessons, linked resources, quizzes, spaced recall, weekly reviews, and progress tracking. The AI Engineer course includes a document-question-answering capstone.

> **Project status:** Portfolio and local-learning project. The PHP/MySQL backend is designed for a local XAMPP setup. Do not expose this version to the public internet without a security review and production-ready hosting configuration.

## What it demonstrates

- React UI built with Vite, with responsive dashboard and schedule views.
- PHP API using PDO and MySQL for account authentication and per-user progress.
- Password hashing, session cookies, first-login password changes, and role-based admin routes.
- Separate generated AI Engineer (13-week), Python (6-week), React (4-week), TypeScript (4-week), Cybersecurity Fundamentals (4-week), and C# (4-week) plans with learner-selected start dates, task-matched reading, and course videos.
- Per-course progress isolation for task check-offs, quiz attempts, reviews, and capstone deliverables, with legacy progress retained in AI Engineer.
- Saved quiz attempts with answer explanations, retry flow, and review prompts at spaced intervals.
- Weekly learning summaries and a six-milestone capstone tracker with per-deliverable links.
- Progress import/export and catch-up scheduling for unfinished tasks.

## Preview

There is no hosted demo yet; the app currently runs locally with XAMPP. The screenshots below show the learner dashboard and main sections. To try the app, follow the local setup steps below.

![AI Engineer learning tracker dashboard](docs/screenshots/dashboard.jpg)

| Study schedule | Weekly review |
| --- | --- |
| ![13-week study schedule](docs/screenshots/schedule.png) | ![Weekly progress and spaced review](docs/screenshots/weekly-review.jpg) |

| Knowledge checks | Capstone tracker |
| --- | --- |
| ![Knowledge check library](docs/screenshots/knowledge-checks.jpg) | ![Capstone milestones and deliverable links](docs/screenshots/capstone.jpg) |

## Tech stack

| Area | Tools |
| --- | --- |
| Frontend | React, Vite, JavaScript, CSS |
| Backend | PHP, PDO |
| Database | MySQL |
| Local environment | XAMPP |

## Run locally

### Requirements

- Node.js and npm
- XAMPP with Apache and MySQL
- PHP with PDO MySQL enabled

### Setup

1. Clone this repository and open its folder in VS Code.
2. Run `npm install` and then `npm run build`.
3. Start Apache and MySQL from the XAMPP Control Panel.
4. Copy the contents of `dist/`, plus `api.php` and `config.php`, into `C:\xampp\htdocs\ai-engineer-tracker\`.
5. Create `C:\xampp\htdocs\ai-engineer-tracker\config.local.php` with local database settings and a unique first administrator password:

   ```php
   <?php
   define('DB_HOST', '127.0.0.1');
   define('DB_NAME', 'ai_engineer_tracker');
   define('DB_USER', 'root');
   define('DB_PASS', ''); // Set this to your local MySQL password if needed.
   define('ADMIN_INITIAL_PASSWORD', 'use-a-unique-password-at-least-12-chars');
   ```

   `config.local.php` is ignored by Git. Replace the example password locally; never commit it or reuse a personal password.

6. Open `http://localhost/ai-engineer-tracker/` and register a learner account. The first administrator account uses `admin@gmail.com` and the password you set in `ADMIN_INITIAL_PASSWORD`; the app requires changing it after first login.

For frontend development, run `npm run dev` after the XAMPP app folder has been set up. Vite forwards `/api.php` requests to the local XAMPP installation.

After frontend changes, run `npm run build` and copy the new `dist/` contents into the XAMPP app folder. Copy updated PHP files there too when the backend changes. Keep `config.local.php` private and in place.

## Security notes

- Never commit `config.local.php`, real passwords, database exports, or private user data.
- The first administrator password is configured locally; there is no shared default password in the repository.
- The app has not been hardened or reviewed for public internet deployment. Hosting it publicly requires a security review, secure database and secret management, HTTPS, abuse protection, and production server configuration.
- This project is a learning tracker, not a production identity or user-management system.

## Project layout

```text
ai-engineer-tracker/
├── api.php
├── config.php
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── styles.css
    └── data/
        ├── quizzes.js
        └── schedule.js
```

## Learning notes

This project is part of my journey learning to build practical software. The app itself is a study planner; it is not an AI model or an AI-powered assistant. The capstone tracked inside the app is a separate document assistant project.
