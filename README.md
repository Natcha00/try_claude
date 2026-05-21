# Machine Alert Log System

A full-stack CRUD application for managing industrial machine alerts — built as a portfolio project for Qonnect (IIoT Monitoring).

## 🎯 Overview

Monitor and manage real-time alerts from factory machines with a clean, production-ready UI. Track alert severity, update status workflows (`open → acknowledged → resolved`), and filter by machine or severity level.

**Stack**: Vue 3 + TypeScript + Tailwind CSS | Express.js + TypeORM + PostgreSQL

## 🚀 Features

- **Create Alerts**: Submit new alerts with machine, severity, and message
- **List & Filter**: View all alerts with optional filters by machine and severity
- **Status Workflow**: Update alert status through validated state machine (open → acknowledged → resolved)
- **Delete Alerts**: Remove resolved or incorrect alerts
- **Color-Coded Badges**: Visual indicators for severity (low/medium/high/critical) and status
- **Error Handling**: Graceful error banners and loading states
- **Responsive Design**: Works on desktop and mobile with Tailwind CSS

## 📋 Prerequisites

- Node.js (v18+)
- Docker (for PostgreSQL)
- Git

## 🔧 Installation

### 1. Clone & Install Dependencies

```bash
git clone https://github.com/YOUR_USERNAME/machine-alert-log.git
cd machine-alert-log

# Backend
cd backend && npm install && cd ..

# Frontend
cd frontend && npm install && cd ..
```

### 2. Start PostgreSQL Container

```bash
docker run -d \
  --name alert_log_postgres \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=alert_log_db \
  -p 5432:5432 \
  postgres:16-alpine
```

Or if container already exists:
```bash
docker start alert_log_postgres
```

### 3. Create Sample Data

```bash
docker exec alert_log_postgres psql -U postgres -d alert_log_db << EOF
INSERT INTO machine (name, location) VALUES
  ('Conveyor A', 'Assembly Bay 1'),
  ('Pump Station', 'Basement Level'),
  ('CNC Mill #3', 'Machining Floor'),
  ('Compressor B', 'Utility Room');
EOF
```

## 📱 Running the Project

**Terminal 1 — Backend (port 3001)**
```bash
cd backend
npm run dev
# Expect: "Database connected" log
```

**Terminal 2 — Frontend (port 5173)**
```bash
cd frontend
npm run dev
# Visit: http://localhost:5173
```

## 🏗️ Architecture

### Frontend Structure
```
src/
├── api/client.ts          # Axios HTTP client (baseURL: /api)
├── types/index.ts         # TypeScript types (shared with backend)
├── components/
│   ├── StatusBadge.vue    # Color-coded badge display
│   ├── FilterBar.vue      # Machine + severity filters
│   ├── AlertForm.vue      # Create alert form
│   ├── AlertRow.vue       # Single alert row
│   └── AlertTable.vue     # Alert table wrapper
└── views/
    └── AlertsView.vue     # Main page (owns all API state)
```

### Backend Structure
```
src/
├── config/data-source.ts  # TypeORM DataSource
├── entity/
│   ├── Machine.ts         # Machine entity
│   └── Alert.ts           # Alert entity (with status enum)
├── routes/
│   ├── machines.ts        # GET /machines
│   └── alerts.ts          # CRUD routes
├── middleware/
│   └── errorHandler.ts    # Global error handler
└── index.ts               # Express app & server
```

### Database Schema

**Machine**
```sql
CREATE TABLE machine (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  location VARCHAR(200) NOT NULL
);
```

**Alert**
```sql
CREATE TABLE alert (
  id SERIAL PRIMARY KEY,
  machineId INT NOT NULL REFERENCES machine(id) ON DELETE CASCADE,
  severity ENUM('low', 'medium', 'high', 'critical') NOT NULL,
  message TEXT NOT NULL,
  status ENUM('open', 'acknowledged', 'resolved') DEFAULT 'open',
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 🔌 API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/machines` | List all machines |
| GET | `/alerts?machineId=&severity=` | List alerts (optional filters) |
| POST | `/alerts` | Create new alert |
| PATCH | `/alerts/:id/status` | Update alert status |
| DELETE | `/alerts/:id` | Delete alert |

### Example Requests

**Create Alert**
```bash
curl -X POST http://localhost:3001/alerts \
  -H "Content-Type: application/json" \
  -d '{
    "machineId": 1,
    "severity": "high",
    "message": "Temperature exceeds threshold"
  }'
```

**Update Status**
```bash
curl -X PATCH http://localhost:3001/alerts/1/status \
  -H "Content-Type: application/json" \
  -d '{"status": "acknowledged"}'
```

**Filter Alerts**
```bash
curl "http://localhost:3001/alerts?machineId=1&severity=high"
```

## 🎨 Design Decisions

- **Vite Proxy** (`/api → localhost:3001`): No CORS overhead, clean API calls
- **TypeORM `eager: true`**: Auto-join machine data on all alert queries
- **`synchronize: true`**: Auto-create tables on startup (portfolio-friendly)
- **Props-down, Events-up**: All state in `AlertsView`, dumb child components
- **Status State Machine**: Backend enforces valid transitions; frontend shows only valid buttons per row
- **Tailwind v4 + @tailwindcss/vite**: No config file, just `@import "tailwindcss"` in CSS

## 📝 Interview Talking Points

1. **Domain Knowledge**: Built specifically for IIoT monitoring — understands factory machine alert workflows
2. **Status Machine**: Properly enforces state transitions (open → acknowledged → resolved) on backend; frontend respects business logic
3. **TypeORM Efficiency**: Uses `eager: true` and relations to minimize DB queries
4. **Component Architecture**: Clear separation of concerns — stateful parent, presentational children
5. **Error Handling**: Graceful validation, error banners, loading states
6. **Production Readiness**: No over-engineering; pragmatic choices (synchronize, environment variables, Docker for DB)
7. **TypeScript**: Full end-to-end type safety, including API client and shared types

## 🧪 Testing

Manually test CRUD operations:

```bash
# Create alert
curl -X POST http://localhost:3001/alerts -H "Content-Type: application/json" \
  -d '{"machineId":1,"severity":"high","message":"Test"}'

# List alerts
curl http://localhost:3001/alerts

# Update status (valid transition)
curl -X PATCH http://localhost:3001/alerts/1/status -H "Content-Type: application/json" \
  -d '{"status":"acknowledged"}'

# Invalid transition (should return 400)
curl -X PATCH http://localhost:3001/alerts/1/status -H "Content-Type: application/json" \
  -d '{"status":"open"}'

# Delete alert
curl -X DELETE http://localhost:3001/alerts/1
```

## 📦 Dependencies

**Backend**
- express
- typeorm
- pg (PostgreSQL driver)
- ts-node-dev
- dotenv

**Frontend**
- vue@3
- typescript
- axios
- tailwindcss
- vite

## 🛑 Stopping Services

```bash
# Stop Docker container
docker stop alert_log_postgres

# Kill Node processes (if needed)
# Backend: Ctrl+C in terminal
# Frontend: Ctrl+C in terminal
```

## 📄 License

MIT

## 👤 Author

[Your Name] — Portfolio Project for Qonnect IIoT Monitoring Interview

---

**Happy coding! 🚀**
