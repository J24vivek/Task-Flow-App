# Task Flow: Personal To-Do App

Task Flow is a multi-user task manager for planning, prioritizing, and tracking personal work. Each account can only view and manage its own tasks. The project is a full-stack web application built with React on the frontend, Express and MongoDB on the backend, and JWT-based authentication.

---

## Project Overview

Many to-do applications either lack proper user separation or are too complex for personal use. Task Flow focuses on:

- **Secure, private task management:** every account has its own isolated task list.
- **Actionable insight:** user-wide counts for pending, completed, and overdue tasks stay accurate regardless of how the list is filtered.
- **Progress visibility:** a seven-day chart shows how many tasks were completed each day.

---

## Features

### Authentication and Account Management
- Register and log in with JWT authentication
- Secure logout
- Input validation on registration (name, valid email, password rules)
- Rate limiting on authentication requests to reduce brute-force attempts
- Update profile details
- Change password

### Task Management
- Create, edit, delete, complete, and reopen tasks
- Add a title (required), description, priority, and due date
- Search tasks by keyword
- Filter the task list by status or priority
- Required-field validation on task titles

### Dashboard and Analytics
- Summary cards showing user-wide **In progress**, **Completed**, and **Past due** counts
- Summary counts are not affected by task-list filters
- "Last 7 Days" line chart of completed tasks, built with Recharts

### Reliability and Security
- Centralized error-handling middleware for all route failures
- Task ownership enforced on every database query by scoping to the authenticated user's ID
- Security headers via Helmet

---

## Technology Stack

| Layer          | Technologies                                                             |
|----------------|---------------------------------------------------------------------------|
| Frontend       | React, React Router, Axios, Recharts                                       |
| Backend        | Node.js, Express, Mongoose, express-validator, helmet, express-rate-limit  |
| Database       | MongoDB (local instance or MongoDB Atlas)                                 |
| Authentication | JSON Web Tokens (JWT), bcryptjs                                           |
| Testing        | Jest, Supertest                                                           |

---

## System Architecture

```text
┌──────────────────┐     Axios (JWT in          ┌──────────────────┐     Mongoose     ┌──────────────┐
│  React Frontend  │ ─── Authorization header) ─▶│  Express API     │ ───────────────▶ │   MongoDB    │
│  (port 3000)     │                             │  (port 5000)     │                  │              │
└──────────────────┘                             │  - Routes        │                  └──────────────┘
                                                 │  - Validation    │
                                                 │  - Rate limiting │
                                                 │  - Error handler │
                                                 └──────────────────┘
```

**Request flow:**
1. The React frontend sends requests through Axios, attaching the JWT in the `Authorization: Bearer <token>` header.
2. Express applies security middleware (Helmet, rate limiting) and validates input with express-validator.
3. The route handler calls Mongoose models. Every task query includes the authenticated user's ID, so users cannot read or modify other users' data.
4. Any error is passed to the centralized error-handling middleware, which returns a consistent JSON response.

---

## Setup and Installation

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd Task-Flow-App
```

### 2. Backend setup

```powershell
cd backend
npm install
Copy-Item .env.example .env
```

Open `backend/.env` and set a unique `JWT_SECRET`. If you use MongoDB Atlas, set `MONGO_URI` to your connection string. Keep credentials only in `.env`, never in `.env.example`.

### 3. Frontend setup

```powershell
cd ..\frontend
npm install
Copy-Item .env.example .env
```

---

## Running the Application

Start MongoDB first (local service or Atlas connection).

**Terminal 1: backend**

```powershell
cd backend
npm run dev
```

The API runs at `http://localhost:5000`.

**Terminal 2: frontend**

```powershell
cd frontend
npm start
```

Open `http://localhost:3000` in your browser.

---

## Running Tests

The backend includes Jest and Supertest integration tests.

```powershell
cd backend
npm test
```

By default, tests use `mongodb://127.0.0.1:27017/todoapp_test`. To override this, set `TEST_MONGO_URI` to a dedicated database whose name ends in `test`. The integration suite drops that database during cleanup, so never point it at production or development data.

---
## Screenshots

<img width="1263" height="647" alt="Screenshot 2026-12-22 060330" src="https://github.com/user-attachments/assets/1c8c7a17-5334-4148-8230-9c8f7895c8eb" />
<img width="1261" height="643" alt="Screenshot 2026-12-22 055955" src="https://github.com/user-attachments/assets/4ead523d-75c3-45dc-90cc-9f85d1faffd2" />
<img width="1252" height="645" alt="Screenshot 2026-12-22 060050" src="https://github.com/user-attachments/assets/889d14f0-0998-4544-8d28-73c43813d5ff" />
<img width="1262" height="647" alt="Screenshot 2026-12-22 060223" src="https://github.com/user-attachments/assets/9fd53111-ce2a-42ab-a325-b0101b3e7170" />
<img width="1026" height="514" alt="image" src="https://github.com/user-attachments/assets/7e52511f-66e7-4c10-902e-2c3199e8d494" />
<img width="1016" height="572" alt="Screenshot 2026-12-22 061241" src="https://github.com/user-attachments/assets/4f1d8c59-1df3-4e28-a6b3-2f0ad89c51b3" />

---

## Author

**Name:** Vivek Uttamkumar Jagtap

**Institute:** [PES Modern College of Engg.]

**Email:** [vivek_jagtap_comp@moderncoe.edu.in]

**Email:** [jagtap24vivek@gmail.com]

---
