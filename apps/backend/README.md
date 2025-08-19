````markdown
# Backend - Mini Task Manager

NestJS backend for the task manager app.

## 🚀 Features

- User signup & login with JWT
- Task CRUD (Create, Read, Update, Delete)
- Mark tasks as Completed/Pending
- Secured REST API with guards
- Prisma ORM + Postgres

---

## ⚙️ Tech Stack

- **NestJS** for structured backend
- **Prisma** as ORM
- **Postgres** database
- **JWT** authentication

---

## 🔑 API Endpoints

### Auth

- `POST /auth/signup` → create user
- `POST /auth/login` → login and get JWT

### Tasks (protected)

- `GET /tasks` → list all tasks
- `POST /tasks` → create task
- `PUT /tasks/:id` → update task
- `DELETE /tasks/:id` → delete task

---

## ⚙️ Setup

### 1. Install dependencies

```bash
cd apps/backend
npm install
```
````

### 2. Create .env file

DATABASE_URL=postgresql://postgres:postgres@localhost:5432/taskdb
JWT_SECRET=supersecret
PORT=3000

### 3. Start Server

```bash
npm run start:dev
```
