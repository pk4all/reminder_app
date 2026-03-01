# Reminder App (Production-Ready Starter)

A full-stack reminder application built with:

- **Backend:** Node.js, Express.js, PostgreSQL, Sequelize, JWT, bcrypt, dotenv
- **Frontend:** React (Vite), Axios, React Router, Redux Toolkit

## Project structure

```
backend/
frontend/
```

## Backend setup

1. Copy environment file:
   - `cp backend/.env.example backend/.env`
2. Update PostgreSQL credentials.
3. Install and run:

```bash
cd backend
npm install
npm run dev
```

The server runs on `http://localhost:5000`.

## Frontend setup

1. Copy environment file:
   - `cp frontend/.env.example frontend/.env`
2. Install and run:

```bash
cd frontend
npm install
npm run dev
```

The app runs on `http://localhost:5173`.

## API overview

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/reminders`
- `POST /api/reminders`
- `PATCH /api/reminders/:id`
- `DELETE /api/reminders/:id`

## Notes

- Uses MVC-inspired backend organization (`controllers`, `routes`, `models`, `middleware`).
- Includes global error handling middleware.
- Auth-protected reminder routes.
- Frontend includes basic client-side form validation and responsive CSS.
