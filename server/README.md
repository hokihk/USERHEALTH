# User Health — Backend API

## Quick Setup

### Prerequisites
- Node.js 18+
- MySQL 8.0+

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment
```bash
cp .env.example .env
# Edit .env with your MySQL credentials and generate JWT secrets
```

### 3. Create database
```sql
CREATE DATABASE userhealth CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 4. Run migrations
```bash
npm run db:migrate
```

### 5. Seed initial data
```bash
npm run db:seed
```

### 6. Start server
```bash
npm run dev     # development (with hot reload)
npm run start   # production
```

Server runs on http://localhost:5000

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| POST | /api/auth/register | Create account |
| POST | /api/auth/login | Login → JWT tokens |
| POST | /api/auth/refresh | Refresh access token |
| POST | /api/auth/logout | Invalidate tokens |
| GET  | /api/auth/me | Get current user |
| GET/POST | /api/employees | List / Create employees |
| PUT/DELETE | /api/employees/:id | Update / Delete employee |
| GET/POST | /api/exams | List / Create exams |
| POST | /api/exams/:id/decision | Submit medical decision |
| GET/POST | /api/lab-requests | Lab requests |
| PUT | /api/lab-requests/:id/result | Upload result |
| GET/POST | /api/appointments | Appointments |
| GET/POST | /api/certificates | Certificates |
| GET/POST | /api/documents | Documents |
| GET | /api/notifications | Notifications |

## Test Credentials
Password for all accounts: `Password123!`
