
LUCT-APP - Submission Package
-----------------------------

Contents:
- backend/: Express API. Auto-exports combined Excel to backend/exports/reports.xlsx on server start.
- client/: React app (Register + Dashboard). Dashboard shows Recent Reports, All Reports, Courses, Lecturers, Admins, Students.
- database/setup.sql: Creates DB and preloads users (8 students, 2 lecturers, 1 admin), 5 courses, classes, reports, feedback, ratings.
- screenshots/: placeholder screenshots for submission.

Run instructions:
1. Import database: open phpMyAdmin or SQLTools and run 'database/setup.sql'.
2. Backend:
   cd backend
   npm install
   npm run dev
   -> This will generate backend/exports/reports.xlsx automatically (if DB available).
3. Frontend:
   cd client
   npm install
   npm start
4. Open http://localhost:3000

Notes:
- Register creates students (email + password saved hashed).
- No login required to view dashboard.
- Excel export runs automatically on backend startup and is saved as backend/exports/reports.xlsx.

# LUCT Reporting - Full Clean Project

This package contains a clean backend and client (no node_modules).

1) Import the database:
   - Run the SQL file `seed.sql` in your MySQL server to create database, tables and sample data.

2) Backend:
   - cd backend
   - npm install
   - configure .env with your DB creds (example .env included)
   - npm run dev (or npm start)

3) Client:
   - cd client
   - npm install
   - npm start

Frontend expects backend at http://localhost:5000 (API base /api)
