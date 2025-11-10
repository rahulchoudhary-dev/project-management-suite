# 🚀 **GLU Agents - Project Management Dashboard**

> A centralized project & task management system built to help teams organize, monitor, and manage their development workflows efficiently.

---

## 🧾 **Table of Contents**

1. [Overview](#overview)
2. [Tech Stack](#tech-stack)
3. [Folder Structure](#folder-structure)
4. [Features](#features)
5. [Installation & Setup](#installation--setup)
6. [Available Scripts](#available-scripts)
7. [API Documentation](#api-documentation)
8. [Environment Variables](#environment-variables)
9. [Project Commands](#project-commands)
10. [Author](#author)

---

## 🧩 **Overview**

**GLU Agents - Project Management Dashboard** is a backend system designed to manage projects and tasks from a single platform.  
It allows team members and project managers to track project progress, assign tasks, manage milestones, and monitor developer activity — all through a well-structured API layer.

---

## ⚙️ **Tech Stack**

**Backend Framework:**

- Node.js
- Express.js

**Database:**

- PostgreSQL

**ORM & Validation:**

- Sequelize
- Zod

**Authentication & Security:**

- JSON Web Token (JWT)
- bcrypt
- CORS
- dotenv

**File Handling:**

- Multer

---

## 🌟 **Features**

✅ Manage multiple projects and team members  
✅ Assign and track tasks & milestones  
✅ Role-based access control (Admin, Manager, Developer)  
✅ Secure authentication with JWT & bcrypt  
✅ RESTful API with modular routes  
✅ File upload support via Multer  
✅ Validation using Zod schemas  
✅ Sequelize ORM with migrations & seeders  
✅ Swagger-based API documentation

---

## 🧰 **Installation & Setup**

### 1️⃣ Clone the repository

```bash
git clone https://github.com/Creative-Glu/glu-agents-project-management-server.git
cd glu-agents-project-management-server
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Setup environment file

Create a `.env` file (or `.env.development` / `.env.production`) in the project root:

```bash
PORT=4000
NODE_ENV=development

DB_HOST=localhost
DB_PORT=5432
DB_NAME=lu-agents-db
DB_USER=postgres
DB_PASSWORD=your_password
DIALECT=postgres
JWT_SECRET=your_jwt_secret
```

### 4️⃣ Run migrations & seeders

```bash
npm run db:migrate:dev
npm run db:seed:dev
```

### 5️⃣ Start the server

```bash
npm run dev
```

Server will be available at **http://localhost:4000**

---

## 🧑‍💻 **Available Scripts**

| Script                        | Description                                    |
| ----------------------------- | ---------------------------------------------- |
| `npm run dev`                 | Start development server with nodemon          |
| `npm run start`               | Start production server                        |
| `npm run start:dev`           | Run server with .env.development               |
| `npm run start:prod`          | Run server with .env.production                |
| `npm run db:migrate:dev`      | Run database migrations (development)          |
| `npm run db:migrate:prod`     | Run database migrations (production)           |
| `npm run db:migrate:undo:dev` | Rollback last migration (development)          |
| `npm run db:seed:dev`         | Seed development database                      |
| `npm run deploy:prod`         | Deploy using PM2 and run production migrations |

---

## ⚙️ **Environment Variables**

| Variable      | Description                          |
| ------------- | ------------------------------------ |
| `PORT`        | Server port                          |
| `DB_HOST`     | Database host                        |
| `DB_PORT`     | Database port                        |
| `DB_NAME`     | PostgreSQL database name             |
| `DB_USER`     | PostgreSQL username                  |
| `DB_PASSWORD` | PostgreSQL password                  |
| `JWT_SECRET`  | Secret key for JWT authentication    |
| `NODE_ENV`    | Environment (development/production) |

---

## 🧾 **Project Commands**

To manage database migrations and seeds easily:

```bash
# Run migrations
npm run db:migrate:dev

# Rollback last migration
npm run db:migrate:undo:dev

# Run seeders
npm run db:seed:dev
```

To deploy production build:

```bash
npm run deploy:prod
```
