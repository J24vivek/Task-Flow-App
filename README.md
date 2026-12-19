# Personal To-Do App

A multi-user task management web app built for the GetFly Technologies internship
assignment. Every user has their own account and can only see, edit, complete or
delete their own tasks — this is enforced on the backend for every task route, not
just hidden in the UI.

## Features

- User registration, login and logout (JWT based auth)
- Create, view, edit and delete personal tasks
- Mark tasks complete or reopen them
- Tasks have a title, description, priority (low/medium/high) and due date
- Dashboard shows pending, completed and overdue task counts
- Search tasks by title/description, filter by status and priority
- View and update profile details, change password
- Every task is tied to the user who created it, and the backend checks ownership
  on every read/update/delete so one user can never touch another user's tasks

## Tech Stack

- Frontend: React.js, React Router, Axios
- Backend: Node.js, Express.js
- Database: MongoDB (Mongoose)
- Auth: JWT + bcrypt for password hashing

## Project Structure

```
todo-app/
  backend/     Express API, MongoDB models, JWT auth middleware
  frontend/    React app (CRA based)
```

## Setup

### Backend

```
cd backend
npm install
cp .env.example .env
```

Fill in `.env`:

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/todo-app
JWT_SECRET=some_long_random_string
```

Then run:

```
npm run dev
```

The API will start on `http://localhost:5000`.

### Frontend

```
cd frontend
npm install
cp .env.example .env
```

`.env` should point to the backend:

```
REACT_APP_API_URL=http://localhost:5000/api
```

Then run:

```
npm start
```

The app opens on `http://localhost:3000`.

## API Overview

| Method | Route                     | Description                         |
|--------|---------------------------|--------------------------------------|
| POST   | /api/auth/register        | Create a new account                 |
| POST   | /api/auth/login           | Login, returns JWT                   |
| GET    | /api/users/me              | Get logged in user's profile         |
| PUT    | /api/users/me              | Update name/email                    |
| PUT    | /api/users/me/password     | Change password                      |
| GET    | /api/tasks                 | List tasks (supports search/status/priority query params) |
| POST   | /api/tasks                 | Create a task                        |
| GET    | /api/tasks/:id              | Get one task (only if it's yours)    |
| PUT    | /api/tasks/:id              | Update a task (only if it's yours)   |
| DELETE | /api/tasks/:id              | Delete a task (only if it's yours)   |

All `/api/tasks` and `/api/users` routes require an `Authorization: Bearer <token>`
header. The backend reads the logged in user's id from the token and scopes every
database query to that user, so there is no way to access someone else's data even
by guessing task ids.

## How private tasks are handled

Each task document stores a `user` field referencing the owner. Every tasks route
is wrapped with an `auth` middleware that verifies the JWT and attaches `req.userId`.
All queries (`find`, `findOne`, `findOneAndDelete`, etc.) filter by both the task id
**and** `user: req.userId`, so requesting another user's task id simply returns a
404, not their data.

## Screenshots

The repository's existing screenshots are preserved here:

![Dashboard](https://github.com/user-attachments/assets/291bc11d-4b90-44a3-b374-7a06a56f561b)
![Tasks](https://github.com/user-attachments/assets/548d82cb-7b66-4962-9e03-b1b1fa0ff41b)
![Task details](https://github.com/user-attachments/assets/73a5c495-08e0-4d87-9d8b-b9ef459eb204)
![Profile](https://github.com/user-attachments/assets/c87d81ab-a9f8-4fa8-abd0-9298fbc52568)
![Authentication](https://github.com/user-attachments/assets/e3f3f632-66b7-45e3-8ab5-6770a64091a6)

## Notes

- There is no admin role, no task sharing and no assigning tasks to other users,
  as per the assignment requirements.
- `.env` files are git-ignored; only `.env.example` files are committed.
