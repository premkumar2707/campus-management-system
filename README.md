# 🎓 Online Campus Management System
### DBMS Mini Project — Node.js + MySQL

---

## Features
- **Student Management** — Add, edit, delete, search students
- **Faculty Management** — Full faculty records with departments
- **Course Management** — Courses linked to faculty and departments
- **Attendance Tracking** — Mark attendance, summary with % per student
- **Marks & Grades** — Enter marks, auto grade calculation (O/A+/A/B+/B/F)
- **Dashboard** — Live stats, dept-wise charts, recent admissions

---

## Database Schema
- `departments` → `students`, `faculty`, `courses`
- `students` → `attendance`, `marks`
- `courses`  → `attendance`, `marks`
- `faculty`  → `courses`

---

## Setup Instructions

### 1. MySQL Setup
```sql
-- Run the schema file:
mysql -u root -p < db/schema.sql
```

### 2. Configure Environment
```bash
cp .env.example .env
# Edit .env with your MySQL credentials
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Start Server
```bash
npm start
# OR for development with auto-reload:
npm run dev
```

### 5. Open Browser
```
http://localhost:3000
```

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/dashboard/stats | Dashboard statistics |
| GET/POST | /api/students | List / Add students |
| GET/PUT/DELETE | /api/students/:id | Get / Edit / Delete student |
| GET/POST | /api/faculty | List / Add faculty |
| GET/PUT/DELETE | /api/faculty/:id | Edit / Delete faculty |
| GET/POST | /api/courses | List / Add courses |
| PUT/DELETE | /api/courses/:id | Edit / Delete course |
| GET/POST | /api/attendance | Log / Add attendance |
| GET | /api/attendance/summary | Attendance % per student |
| GET/POST | /api/marks | List / Add marks |
| GET | /api/marks/summary | Grade summary |
| GET | /api/departments | All departments |

---

## Grading Logic
| Avg Marks | Grade |
|-----------|-------|
| ≥ 90      | O     |
| ≥ 80      | A+    |
| ≥ 70      | A     |
| ≥ 60      | B+    |
| ≥ 50      | B     |
| < 50      | F     |

---

## Tech Stack
- **Backend:** Node.js, Express.js
- **Database:** MySQL 8.0
- **Frontend:** Vanilla HTML/CSS/JS (no framework)
- **ORM:** mysql2 (raw queries)
