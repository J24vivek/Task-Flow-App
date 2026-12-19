# Task Flow — Personal To-Do App

A multi-user task manager for planning, prioritizing, and tracking personal work.
Each account can only view and manage its own tasks; task ownership is enforced
in the backend on every task request.

## Features

- Register, log in, and log out with JWT authentication
- Create, edit, delete, complete, and reopen tasks
- Add descriptions, priorities, and due dates
- Search tasks and filter by status or priority
- Review pending, completed, and overdue task counts
- Update profile details and change password

## Tech stack

- **Frontend:** React, React Router, Axios
- **Backend:** Node.js, Express
- **Database:** MongoDB with Mongoose
- **Authentication:** JWT and bcryptjs

## Project structure

```text
todo-app/
  backend/     Express API, MongoDB models, authentication and task routes
  frontend/    React web application
```

## Run locally

Requirements: Node.js and MongoDB. The included backend environment example uses
a local MongoDB instance at `127.0.0.1:27017`.

### Backend

In PowerShell:

```powershell
cd backend
npm install
Copy-Item .env.example .env
```

Set a unique `JWT_SECRET` in `backend/.env`. If using MongoDB Atlas instead of
local MongoDB, set `MONGO_URI` to your own Atlas connection string and allow
your current IP in Atlas Network Access. Keep credentials in `.env`, never in
`.env.example`.

Start the API:

```powershell
npm run dev
```

The API listens at `http://localhost:5000`.

### Frontend

In a second terminal:

```powershell
cd frontend
npm install
Copy-Item .env.example .env
npm start
```

The web app opens at `http://localhost:3000`.

## API overview

| Method | Route | Description |
|---|---|---|
| POST | `/api/auth/register` | Create an account |
| POST | `/api/auth/login` | Log in and receive a JWT |
| GET | `/api/users/me` | Get the current user's profile |
| PUT | `/api/users/me` | Update profile details |
| PUT | `/api/users/me/password` | Change password |
| GET | `/api/tasks` | List tasks; supports search and status/priority filters |
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks/:id` | Get one owned task |
| PUT | `/api/tasks/:id` | Update an owned task |
| DELETE | `/api/tasks/:id` | Delete an owned task |

All `/api/users` and `/api/tasks` routes require an
`Authorization: Bearer <token>` header. Task queries are scoped to the
authenticated user, so another user's task cannot be read or changed by
guessing its ID.

## Screenshots

Existing repository screenshots:

![Dashboard](https://github.com/user-attachments/assets/291bc11d-4b90-44a3-b374-7a06a56f561b)
![Tasks](https://github.com/user-attachments/assets/548d82cb-7b66-4962-9e03-b1b1fa0ff41b)
![Task details](https://github.com/user-attachments/assets/73a5c495-08e0-4d87-9d8b-b9ef459eb204)
![Profile](https://github.com/user-attachments/assets/c87d81ab-a9f8-4fa8-abd0-9298fbc52568)
![Authentication](https://github.com/user-attachments/assets/e3f3f632-66b7-45e3-8ab5-6770a64091a6)
