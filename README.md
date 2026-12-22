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

| Layer          | Technologies                                                        |
|----------------|---------------------------------------------------------------------|
| Frontend       | React, React Router, Axios, Recharts                                |
| Backend        | Node.js, Express, Mongoose, express-validator, helmet, express-rate-limit |
| Database       | MongoDB (local instance or MongoDB Atlas)                           |
| Authentication | JSON Web Tokens (JWT), bcryptjs                                     |
| Testing        | Jest, Supertest                                                     |

---

## System Architecture

```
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

## Project Structure

```
Task-Flow-App/
├── backend/
│   ├── config/
│   │   └── db.js                # MongoDB connection setup
│   ├── middleware/
│   │   ├── auth.js              # JWT verification; attaches req.user
│   │   └── errorHandler.js      # Centralized error-handling middleware
│   ├── models/
│   │   ├── User.js              # User schema (name, email, hashed password)
│   │   └── Task.js              # Task schema (title, description, priority, dueDate, completed, owner)
│   ├── routes/
│   │   ├── auth.js              # Register and login
│   │   ├── users.js             # Profile and password management
│   │   └── tasks.js             # Task CRUD, search, filters, and statistics
│   ├── tests/                   # Jest and Supertest integration tests
│   ├── .env.example             # Environment variable template (no secrets)
│   ├── .gitignore
│   ├── package.json
│   └── server.js                # Application entry point
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/          # Reusable UI components
│   │   ├── pages/               # Dashboard, login, register, and settings pages
│   │   ├── services/            # Axios API client
│   │   └── App.js               # Routing and app shell
│   ├── .env.example
│   └── package.json
└── README.md
```

---

## Data Models

### User

| Field      | Type     | Description                                 |
|------------|----------|---------------------------------------------|
| `_id`      | ObjectId | Unique identifier                           |
| `name`     | String   | Display name                                |
| `email`    | String   | Unique, valid email address                 |
| `password` | String   | bcrypt hash (never stored or returned as plain text) |
| `createdAt`| Date     | Automatically generated                     |
| `updatedAt`| Date     | Automatically generated                     |

### Task

| Field         | Type     | Description                                      |
|---------------|----------|--------------------------------------------------|
| `_id`         | ObjectId | Unique identifier                                |
| `user`        | ObjectId | Reference to the owning user (enforces ownership)|
| `title`       | String   | Required                                         |
| `description` | String   | Optional details                                 |
| `priority`    | String   | `low`, `medium`, or `high`                       |
| `dueDate`     | Date     | Optional deadline                                |
| `completed`   | Boolean  | Completion status                                |
| `createdAt`   | Date     | Automatically generated                          |
| `updatedAt`   | Date     | Automatically generated                          |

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
---

## Screenshots

**Dashboard: unfiltered task totals and seven-day completion trend**

![Dashboard overview](screenshots/dashboard-overview.png)

**Seven-day completion trend with tooltip**

![Seven-day trend](screenshots/dashboard-trend.png)

**Quick capture form for creating a task**

![Quick capture form](screenshots/quick-capture.png)

---
---

## Author

**Name:** Vivek Uttamkumar Jagtap
**Institute:** [PES Modern College of Engg.]
**Email:** [vivek_jagtap_comp@moderncoe.edu.in]
**Email:** [jagtap24vivek@gmail.com]

---
