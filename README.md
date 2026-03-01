# Reminder App (Full Stack)

Production-ready reminder management app with authentication.

## Tech Stack
- **Backend:** Node.js, Express, PostgreSQL, Sequelize ORM, JWT, bcrypt, dotenv
- **Frontend:** React + Vite, Axios, React Router, Redux Toolkit

## Project Structure

- `backend/` Express API with MVC architecture
- `frontend/` React SPA

## Backend Setup

1. Copy env file:
   ```bash
   cp backend/.env.example backend/.env
   ```
2. Update PostgreSQL credentials in `backend/.env`.
3. Install dependencies and run:
   ```bash
   cd backend
   npm install
   npm run dev
   ```

API base URL: `http://localhost:5000/api`

## Frontend Setup

1. Copy env file:
   ```bash
   cp frontend/.env.example frontend/.env
   ```
2. Install dependencies and run:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

Frontend URL: `http://localhost:5173`

## Core Features

- User registration/login (JWT auth)
- Protected routes and authenticated API requests
- Create/list/update/delete reminders
- Form validation on frontend and backend
- Centralized error handling middleware
- Responsive UI layout
