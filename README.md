# Personal To-Do App

A multi-user task management web app. Each user has their own account and can
only see, edit, complete or delete their own tasks — this is enforced on the
backend for every task request, not just hidden in the UI.

## Features

- Register, login, logout (JWT based)
- Create, edit, delete tasks
- Mark tasks complete or reopen them
- Each task has a title, description, priority (low/medium/high) and due date
- Dashboard shows pending, completed and overdue task counts
- Search tasks by title/description, filter by status and priority
- View/update profile details, change password

## Tech Stack

- **Frontend:** React.js, React Router, Axios
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose)
- **Auth:** JWT + bcryptjs for password hashing

## Project Structure

```
todo-app/
  backend/     Express API, MongoDB models, JWT auth middleware
  frontend/    React app
```

## Setup

### Backend

```bash
cd backend
npm install
cp .env.example .env
```

Fill in `.env`:

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=any_long_random_string
```

Run it:

```bash
npm run dev
```

Backend runs on `http://localhost:5000`.

### Frontend

```bash
cd frontend
npm install
cp .env.example .env
```

`.env` should point to the backend:

```
REACT_APP_API_URL=http://localhost:5000/api
```

Run it:

```bash
npm start
```

Frontend opens on `http://localhost:3000`.

## API Endpoints

| Method | Route | Description |
|---|---|---|
| POST | /api/auth/register | Create a new account |
| POST | /api/auth/login | Login, returns a JWT |
| GET | /api/users/me | Get logged in user's profile |
| PUT | /api/users/me | Update name/email |
| PUT | /api/users/me/password | Change password |
| GET | /api/tasks | List tasks (supports search/status/priority filters) |
| POST | /api/tasks | Create a task |
| GET | /api/tasks/:id | Get one task |
| PUT | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |

All `/api/tasks` and `/api/users` routes require an `Authorization: Bearer <token>`
header.

## How private tasks are handled

Every task stores a `user` field referencing its owner. All task routes run
through an `auth` middleware that reads the logged-in user's id from the JWT.
Every database query for a task filters by both the task's id **and**
`user: <that id>`, so requesting another user's task returns a 404 instead of
their data — there's no way to access someone else's tasks even by guessing
task ids.

## Screenshots

<img width="1168" height="643" alt="Screenshot 2026-12-19 220437" src="https://github.com/user-attachments/assets/291bc11d-4b90-44a3-b374-7a06a56f561b" />
<img width="1084" height="640" alt="Screenshot 2026-12-19 213743" src="https://github.com/user-attachments/assets/548d82cb-7b66-4962-9e03-b1b1fa0ff41b" />
<img width="1166" height="643" alt="Screenshot 2026-12-19 214207" src="https://github.com/user-attachments/assets/73a5c495-08e0-4d87-9d8b-b9ef459eb204" />
<img width="1045" height="474" alt="Screenshot 2026-12-19 214415" src="https://github.com/user-attachments/assets/c87d81ab-a9f8-4fa8-abd0-9298fbc52568" />
<img width="802" height="498" alt="Screenshot 2026-12-19 214518" src="https://github.com/user-attachments/assets/e3f3f632-66b7-45e3-8ab5-6770a64091a6" />



