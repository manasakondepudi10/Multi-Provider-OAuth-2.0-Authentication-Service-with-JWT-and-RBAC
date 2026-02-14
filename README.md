# Multi-Provider OAuth 2.0 Authentication Service

## Overview

This project implements a **production-ready authentication and authorization service** using **Node.js, Express, PostgreSQL, Redis, Prisma, Docker, OAuth 2.0, JWT, and RBAC**.

The service supports:

* Local email/password authentication
* OAuth 2.0 login (Google, GitHub)
* JWT access and refresh token management
* Redis-based refresh token storage
* Role-Based Access Control (RBAC)
* Rate limiting protection for authentication endpoints
* Fully containerized multi-service environment using Docker Compose

---

## Tech Stack

* Node.js / Express
* PostgreSQL
* Redis
* Prisma ORM
* JWT (jsonwebtoken)
* Docker & Docker Compose

---

## Project Structure

```
auth-service/
│
├── docker-compose.yml
├── Dockerfile
├── README.md
├── submission.json
├── .env.example
│
├── prisma/
│   ├── schema.prisma
│   └── seed.js
│
├── scripts/
│   └── start.sh
│
├── src/
│   ├── routes/
│   ├── middleware/
│   ├── utils/
│   ├── config/
│   ├── app.js
│   └── server.js
```

---

## Setup Instructions

### 1. Clone the repository

```
git clone <repo-url>
cd auth-service
```

### 2. Create environment file

Copy:

```
.env.example → .env
```

Fill values for:

* DATABASE_URL
* REDIS_URL
* JWT secrets
* OAuth credentials

---

### 3. Run using Docker

```
docker compose up --build
```

The following services will start:

* Application server
* PostgreSQL database
* Redis cache

Database migrations and seed users will run automatically.

---

## Seeded Test Users

| Role  | Email                                         | Password          |
| ----- | --------------------------------------------- | ----------------- |
| Admin | [admin@example.com](mailto:admin@example.com) | AdminPassword123! |
| User  | [user@example.com](mailto:user@example.com)   | UserPassword123!  |

---

## API Endpoints

### Authentication

* `POST /api/auth/register`
* `POST /api/auth/login`
* `POST /api/auth/refresh`
* `GET /api/auth/google`
* `GET /api/auth/github`

### Users

* `GET /api/users/me`
* `PATCH /api/users/me`
* `GET /api/users` (Admin only)

---

## Security Features

* Password hashing using bcrypt
* JWT access and refresh tokens
* Redis refresh token rotation
* Rate limiting for login/register endpoints
* RBAC middleware for protected admin routes

---

## Running Tests (manual)

After startup:

```
POST /api/auth/login
```

with seeded credentials to obtain tokens and test protected endpoints.

---

## Health Check

```
GET /health
```

Returns:

```
OK
```

---

## Notes

* All services start using a single Docker Compose command.
* Database migrations and seeding run automatically on container startup.
* No secrets are stored in the repository; environment variables are used instead.
