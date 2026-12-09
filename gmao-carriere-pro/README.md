# 🏗️ GMAO Carrière Pro – Enterprise CMMS

[![License: Proprietary](https://img.shields.io/badge/License-Proprietary-red.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-20+-green.svg)](https://nodejs.org/)
[![NestJS](https://img.shields.io/badge/NestJS-10+-red.svg)](https://nestjs.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-14+-blue.svg)](https://www.postgresql.org/)

> **Enterprise-grade Computerized Maintenance Management System (CMMS) for mining, quarry operations, and heavy equipment fleets.**

---

## 🎯 What is GMAO Carrière Pro?

GMAO Carrière Pro is a comprehensive **Enterprise Asset Management (EAM)** and **Computerized Maintenance Management System (CMMS)** designed specifically for:

- 🏭 **Open-pit mining operations**
- 🪨 **Quarry management**
- 🚜 **Heavy equipment fleets**
- 🔧 **Industrial maintenance teams**

### Core Capabilities

| Feature | Description |
|---------|-------------|
| ✅ **CMMS/GMAO** | Complete work order management with preventive/predictive maintenance |
| ✅ **EAM** | Full asset lifecycle from acquisition to disposal |
| ✅ **IoT Integration** | Real-time sensor monitoring and alerts |
| ✅ **Multi-Site** | Manage multiple operational sites from one platform |
| ✅ **Mobile-Ready** | Optimized API for field technicians (offline-capable) |
| ✅ **AI-Ready** | Architecture ready for predictive maintenance ML models |

---

## 🚀 Quick Start

### Using Docker Compose (Recommended)

```bash
# Clone repository
cd gmao-carriere-pro

# Start all services
docker-compose up -d

# Wait 30 seconds for services to initialize
docker-compose ps

# Access Swagger UI
open http://localhost:3000/api/docs
```

### Create Admin User

```bash
curl -X POST http://localhost:3000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "email": "admin@carriere.pro",
    "password": "Admin@123!",
    "firstName": "System",
    "lastName": "Administrator",
    "role": "SUPER_ADMIN"
  }'
```

📖 **See [QUICKSTART.md](QUICKSTART.md) for detailed setup instructions.**

---

## 🏛️ Architecture

```
┌─────────────────────────────────────────────────┐
│              Frontend (Web/Mobile)              │
│         React.js / React Native (Future)        │
└────────────────────┬────────────────────────────┘
                     │ REST API / WebSocket
                     ▼
┌─────────────────────────────────────────────────┐
│              API Gateway (NestJS)               │
│     Auth │ Core API │ Realtime │ IoT Ingest    │
└────────────────────┬────────────────────────────┘
                     │
        ┌────────────┼────────────┐
        ▼            ▼            ▼
   ┌────────┐  ┌──────────┐  ┌─────────┐
   │PostgreSQL│ │  Redis   │  │  AI/ML  │
   │  (DB)   │  │ (Cache)  │  │Service  │
   └────────┘  └──────────┘  └─────────┘
```

### Technology Stack

| Layer | Technology |
|-------|------------|
| **Backend** | NestJS (Node.js), TypeScript |
| **Database** | PostgreSQL 14+ with TypeORM |
| **Cache** | Redis (sessions, KPIs) |
| **Auth** | JWT + Refresh Tokens, bcrypt |
| **Documentation** | Swagger/OpenAPI (auto-generated) |
| **Containerization** | Docker, Kubernetes-ready |
| **Cloud** | AWS/Azure/GCP compatible |

---

## 📦 Implemented Modules

### ✅ Phase 1-2: Foundation & Core (Completed)

| Module | Status | Features |
|--------|--------|----------|
| **Authentication** | ✅ Complete | JWT, Refresh Tokens, RBAC (7 roles) |
| **User Management** | ✅ Complete | Skills, certifications, shift planning |
| **Site Management** | ✅ Complete | Multi-site, GPS coordinates |
| **Equipment (EAM)** | ✅ Complete | Lifecycle, hierarchy, status tracking |
| **Work Orders** | ✅ Complete | All types, workflow, labor/parts tracking |
| **Maintenance Plans** | ✅ Complete | Preventive, predictive, condition-based |
| **Inventory** | ✅ Complete | Spare parts, suppliers, stock alerts |
| **IoT Integration** | ✅ Complete | Sensor data, thresholds, alerts |

### ⏳ Phase 3-5: Advanced (Roadmap)

| Module | Status | ETA |
|--------|--------|-----|
| **Analytics Dashboard** | 🚧 Stub | Q2 2025 |
| **Mobile App** | 📋 Planned | Q3 2025 |
| **AI Predictive Maintenance** | 📋 Planned | Q4 2025 |
| **ERP Integration (SAP/Oracle)** | 📋 Planned | Q1 2026 |
| **GPS Fleet Tracking** | 📋 Planned | Q2 2026 |

---

## 📡 API Endpoints

### Authentication
- `POST /api/v1/auth/register` - Register new user
- `POST /api/v1/auth/login` - Login (returns JWT)
- `POST /api/v1/auth/refresh` - Refresh access token
- `GET /api/v1/auth/profile` - Get current user

### Equipment Management
- `GET /api/v1/equipment` - List all equipment
- `POST /api/v1/equipment` - Create equipment
- `GET /api/v1/equipment/:id` - Get details
- `PUT /api/v1/equipment/:id` - Update equipment
- `GET /api/v1/equipment/:id/history` - Maintenance history

### Work Orders
- `GET /api/v1/work-orders` - List WOs (with filters)
- `POST /api/v1/work-orders` - Create WO
- `POST /api/v1/work-orders/:id/assign` - Assign technician
- `POST /api/v1/work-orders/:id/start` - Start work
- `POST /api/v1/work-orders/:id/complete` - Complete work
- `GET /api/v1/work-orders/stats/kpi` - Get MTTR, MTBF

### Inventory
- `GET /api/v1/inventory/parts` - List spare parts
- `POST /api/v1/inventory/parts` - Add part
- `POST /api/v1/inventory/parts/:id/stock` - Update stock

### IoT
- `POST /api/v1/iot/data` - Ingest sensor data
- `GET /api/v1/iot/equipment/:id` - Sensor history

📖 **Full API documentation: [DOCUMENTATION.md](DOCUMENTATION.md)**

---

## 🔐 Security Features

- ✅ **JWT Authentication** with refresh tokens
- ✅ **Role-Based Access Control (RBAC)** - 7 permission levels
- ✅ **Password Hashing** (bcrypt, 10 rounds)
- ✅ **Input Validation** (class-validator)
- ✅ **CORS Protection**
- ✅ **Helmet Headers**
- ✅ **Audit Logging** (all mutations tracked)
- ✅ **Data Encryption** ready (at rest & in transit)

### Roles

| Role | Permissions |
|------|-------------|
| SUPER_ADMIN | Full system access, all sites |
| SITE_ADMIN | Full access to assigned site(s) |
| MAINTENANCE_MANAGER | Manage WOs, plans, team |
| SUPERVISOR | View all, assign WOs, approve |
| TECHNICIAN | View assigned WOs, update status |
| OPERATOR | Report issues, view equipment |
| VIEWER | Read-only access |

---

## 🗄️ Database Schema

Core entities include:

- **Users** - Authentication, roles, skills, certifications
- **Sites** - Multi-site locations with GPS
- **Equipment** - Assets with hierarchy (Site → Area → Section → Equipment)
- **Work Orders** - Complete workflow with labor/parts tracking
- **Maintenance Plans** - Schedules for preventive/predictive maintenance
- **Inventory Parts** - Spare parts with stock management
- **Suppliers** - Vendor management
- **IoT Data** - Time-series sensor readings

📖 **Full schema: [DOCUMENTATION.md - Database Schema](DOCUMENTATION.md#database-schema)**

---

## 🚢 Deployment

### Docker (Development)
```bash
docker-compose up -d
```

### Kubernetes (Production)
```bash
kubectl apply -f k8s/deployment.yaml
kubectl apply -f k8s/service.yaml
```

### Environment Variables

```env
NODE_ENV=production
PORT=3000
DB_HOST=your-db-host
DB_USERNAME=postgres
DB_PASSWORD=secure-password
DB_NAME=gmao_carriere_pro
JWT_SECRET=super-secret-key-min-32-chars
JWT_EXPIRATION=15m
REFRESH_SECRET=super-secret-refresh-key
REFRESH_EXPIRATION=7d
```

📖 **Deployment guide: [DOCUMENTATION.md - Deployment](DOCUMENTATION.md#deployment)**

---

## 🧪 Testing

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov
```

---

## 📊 Key Performance Indicators (KPIs)

The system tracks critical maintenance metrics:

| KPI | Description | Formula |
|-----|-------------|---------|
| **MTTR** | Mean Time To Repair | Total repair time / Number of repairs |
| **MTBF** | Mean Time Between Failures | Total uptime / Number of failures |
| **Availability** | Equipment availability % | Uptime / (Uptime + Downtime) × 100 |
| **OEE** | Overall Equipment Effectiveness | Availability × Performance × Quality |
| **WO Compliance** | Preventive maintenance compliance | On-time PMs / Total PMs × 100 |

---

## 📱 Mobile App (Coming Soon)

Features planned for React Native mobile app:

- ✅ Offline mode for remote sites
- ✅ Work order execution
- ✅ Photo upload for documentation
- ✅ QR code scanning for equipment
- ✅ Push notifications
- ✅ GPS tracking

---

## 🔮 Roadmap

### Phase 3: Analytics & Reporting (Q2 2025)
- [ ] Custom dashboards
- [ ] Advanced KPI tracking
- [ ] Export to Excel/PDF
- [ ] Scheduled reports

### Phase 4: AI & Predictive Maintenance (Q4 2025)
- [ ] Failure prediction models
- [ ] Remaining Useful Life (RUL)
- [ ] Anomaly detection
- [ ] Recommendation engine

### Phase 5: Enterprise Integration (Q1 2026)
- [ ] SAP PM integration
- [ ] Oracle EAM connector
- [ ] ERP financial sync
- [ ] PowerBI/Tableau integration

### Phase 6: Advanced Features (Q2 2026)
- [ ] Real-time WebSocket updates
- [ ] GPS fleet tracking
- [ ] AR maintenance guides
- [ ] Voice commands

---

## 🤝 Contributing

This is a proprietary enterprise application. For partnership or customization inquiries, please contact the development team.

---

## 📄 License

Proprietary - All rights reserved.

---

## 📞 Support

- **Documentation**: [DOCUMENTATION.md](DOCUMENTATION.md)
- **Quick Start**: [QUICKSTART.md](QUICKSTART.md)
- **API Docs**: http://localhost:3000/api/docs (when running)
- **Health Check**: http://localhost:3000/health

---

*Built with ❤️ for the mining and quarry industry*  
**GMAO Carrière Pro v1.0.0**  
*Enterprise CMMS/EAM Platform*
