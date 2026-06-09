# User Health — Occupational Health Management Platform

منصة متكاملة لإدارة الصحة المهنية داخل المؤسسات والشركات.

---

## Overview

User Health connects employees, doctors, lab technicians, lawyers, and administrators in a single unified platform for managing occupational health workflows — from medical examinations to legal compliance.

**Tech Stack:**
- **Frontend:** React 19, TypeScript, Tailwind CSS v4, Vite 6, Zustand
- **Backend:** Express.js, Node.js, Socket.io
- **Database:** MySQL + Prisma ORM
- **Auth:** JWT (access + refresh tokens)
- **Real-time:** Socket.io WebSocket

---

## Project Structure

```
user-health/
├── src/                    # Frontend (React + TypeScript)
│   ├── views/              # Page components per role
│   ├── components/         # Shared UI components
│   ├── services/           # API service layer
│   ├── store.ts            # Zustand global state
│   ├── i18n.ts             # Arabic / English translations
│   └── hooks/              # useSocket, useAuth
├── server/                 # Backend (Express.js)
│   ├── src/
│   │   ├── routes/         # API route handlers
│   │   ├── middleware/     # JWT auth, roles, error handler
│   │   └── socket/         # Real-time notifications
│   └── prisma/
│       ├── schema.prisma   # Database schema (12 models)
│       └── seed.ts         # Demo seed data
├── .env.example            # Frontend environment template
└── server/.env.example     # Backend environment template
```

---

## Quick Start

### Prerequisites
- Node.js 18+
- MySQL 8.0+

### 1. Clone & Install

```bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd server && npm install && cd ..
```

### 2. Configure Environment

```bash
# Frontend
cp .env.example .env.local
# Edit VITE_API_URL if your server runs on a different port

# Backend
cd server
cp .env.example .env
```

Edit `server/.env`:
```env
DATABASE_URL="mysql://root:YOUR_PASSWORD@localhost:3306/userhealth"
JWT_SECRET="generate-with: openssl rand -hex 32"
REFRESH_SECRET="generate-with: openssl rand -hex 32"
JWT_EXPIRES_IN="15m"
REFRESH_EXPIRES_IN="7d"
PORT=5000
NODE_ENV=development
FRONTEND_URL="http://localhost:5173"
```

### 3. Setup Database

```sql
-- In MySQL client
CREATE DATABASE userhealth CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

```bash
cd server

# Run migrations (creates all tables)
npm run db:migrate

# Seed demo data
npm run db:seed
```

### 4. Run

```bash
# Terminal 1 — Backend
cd server && npm run dev

# Terminal 2 — Frontend
npm run dev
```

Frontend: http://localhost:5173  
Backend API: http://localhost:5000/api  
Prisma Studio: `cd server && npm run db:studio`

---

## Demo Credentials

All accounts use password: **`Password123!`**

| Email | Role |
|---|---|
| admin@userhealth.com | Administrator |
| doctor@userhealth.com | Clinical Doctor |
| lab@userhealth.com | Lab Technician |
| lawyer@userhealth.com | Legal Counsel |
| emp@userhealth.com | Employee |

---

## User Roles & Features

### Administrator
- Full workforce management (add/edit/delete employees)
- Doctor & laboratory management
- Compliance monitoring & certificates
- AI risk analysis dashboard
- Activity audit log

### Clinical Doctor
- Patient management & medical examinations
- Lab request creation & result review
- Medical decisions (Fit / Unfit / Restricted)
- Health certificates (PDF export)
- Appointment scheduling

### Lab Technician
- Incoming lab request queue
- Result upload with file attachment
- Status tracking per request

### Legal Counsel
- Legal case management (Open / Closed)
- Consultation messaging per case
- Compliance file review

### Employee
- Personal health status dashboard
- Upcoming appointments
- Documents & health certificates
- Notifications

---

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/login` | Login → JWT tokens |
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/refresh` | Refresh access token |
| POST | `/api/auth/logout` | Invalidate refresh token |
| GET | `/api/auth/me` | Current user info |
| GET/POST | `/api/employees` | List / create employees |
| PUT/DELETE | `/api/employees/:id` | Update / delete employee |
| GET/POST | `/api/exams` | List / create medical exams |
| POST | `/api/exams/:id/decision` | Submit exam decision |
| GET/POST | `/api/lab-requests` | List / create lab requests |
| PUT | `/api/lab-requests/:id/result` | Upload lab result file |
| GET/POST | `/api/appointments` | List / create appointments |
| GET | `/api/certificates` | List certificates |
| PUT | `/api/certificates/:id/revoke` | Revoke certificate |
| GET | `/api/notifications` | User notifications |
| GET/POST | `/api/documents` | Documents management |

---

## Production Build

```bash
# Build frontend
npm run build
# → Output: dist/

# Build backend
cd server && npm run build
# → Output: server/dist/

# Run production backend
cd server && npm start
```

---

## Database Management

```bash
cd server

npm run db:migrate       # Run pending migrations
npm run db:seed          # Seed demo data
npm run db:studio        # Open Prisma Studio (GUI)
npm run db:reset         # Reset DB and re-seed
npm run db:migrate:prod  # Deploy migrations (production)
```

---

## Environment Variables Reference

### Frontend (`.env.local`)
| Variable | Default | Description |
|---|---|---|
| `VITE_API_URL` | `http://localhost:5000/api` | Backend API base URL |

### Backend (`server/.env`)
| Variable | Required | Description |
|---|---|---|
| `DATABASE_URL` | ✅ | MySQL connection string |
| `JWT_SECRET` | ✅ | Access token signing secret |
| `REFRESH_SECRET` | ✅ | Refresh token signing secret |
| `JWT_EXPIRES_IN` | ✅ | Access token TTL (e.g. `15m`) |
| `REFRESH_EXPIRES_IN` | ✅ | Refresh token TTL (e.g. `7d`) |
| `PORT` | ✅ | Server port (default: 5000) |
| `FRONTEND_URL` | ✅ | Frontend origin for CORS |
| `NODE_ENV` | ✅ | `development` or `production` |
| `UPLOAD_DIR` | — | File upload directory (default: `uploads`) |

---

## License

Private — All rights reserved.
