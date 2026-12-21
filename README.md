# Task Flow — Personal To-Do App

Task Flow is a multi-user task manager for planning, prioritizing, and tracking
personal work. Each account can only view and manage its own tasks.

## Features

- Register and log in with JWT authentication; log out securely
- Validate registration fields and required task titles
- Rate-limit authentication requests
- Create, edit, delete, complete, and reopen tasks
- Add descriptions, priorities, and due dates
- Search tasks and filter the task list by status or priority
- Show user-wide pending, completed, and overdue counts that do not change with
  task-list filters
- Visualize completed tasks over the last seven days
- Update profile details and change password
- Forward route failures to centralized error-handling middleware
- Enforce task ownership by scoping task queries to the authenticated user

## Technologies Used

- **Frontend:** React, React Router, Axios, Recharts
- **Backend:** Node.js, Express, Mongoose, express-validator, helmet,
  express-rate-limit
- **Database:** MongoDB
- **Authentication:** JWT, bcryptjs
- **Testing:** Jest, Supertest

## Architecture

React frontend → Axios (JWT in Authorization header) → Express API →
centralized error-handling middleware → Mongoose → MongoDB. Task ownership is
enforced on every query by scoping to the authenticated user's id.

## Setup / Installation

Requirements: Node.js and MongoDB. The backend environment example uses a local
MongoDB instance at `127.0.0.1:27017`.

In PowerShell, install the backend dependencies and create its environment file:

```powershell
cd backend
npm install
Copy-Item .env.example .env
```

Set a unique `JWT_SECRET` in `backend/.env`. For MongoDB Atlas, set `MONGO_URI`
to your connection string and allow your current IP in Atlas Network Access.
Keep credentials in `.env`, never in `.env.example`.

The backend test suite uses `mongodb://127.0.0.1:27017/todoapp_test` by default.
If you set `TEST_MONGO_URI`, use a dedicated database whose name ends in
`test`; the integration suite drops that test database during cleanup.

Install frontend dependencies and create its environment file:

```powershell
cd ..\frontend
npm install
Copy-Item .env.example .env
```

## Run Instructions

Start MongoDB, then run the backend from `backend/`:

```powershell
npm run dev
```

The API listens at `http://localhost:5000`. To run the backend tests, run
`npm test` from `backend/`.

In a second terminal, start the frontend from `frontend/`:

```powershell
npm start
```

The web app opens at `http://localhost:3000`.

### API Overview

| Method | Route | Description |
|---|---|---|
| POST | `/api/auth/register` | Register with a name, valid email, and password |
| POST | `/api/auth/login` | Log in and receive a JWT |
| GET | `/api/users/me` | Get the current user's profile |
| PUT | `/api/users/me` | Update profile details |
| PUT | `/api/users/me/password` | Change password |
| GET | `/api/tasks` | List tasks; supports search and status/priority filters |
| GET | `/api/tasks/stats/summary` | Get user-wide task counts and seven-day completion trend |
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks/:id` | Get one owned task |
| PUT | `/api/tasks/:id` | Update an owned task |
| DELETE | `/api/tasks/:id` | Delete an owned task |

All `/api/users` and `/api/tasks` routes require an
`Authorization: Bearer <token>` header.

## Screenshots

Dashboard showing the unfiltered task totals and seven-day completion trend:

![Task Flow dashboard stats and trend](./screenshots/dashboard-stats.png)

Additional application screenshots:

![Tasks](https://github.com/user-attachments/assets/548d82cb-7b66-4962-9e03-b1b1fa0ff41b)
![Task details](https://github.com/user-attachments/assets/73a5c495-08e0-4d87-9d8b-b9ef459eb204)
![Profile](https://github.com/user-attachments/assets/c87d81ab-a9f8-4fa8-abd0-9298fbc52568)
![Authentication](https://github.com/user-attachments/assets/e3f3f632-66b7-45e3-8ab5-6770a64091a6)
