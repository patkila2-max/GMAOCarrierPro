# 🏗️ GMAO Carrière Pro – Enterprise Documentation

## 📖 Table of Contents
1. [Overview](#overview)
2. [Architecture](#architecture)
3. [Getting Started](#getting-started)
4. [API Reference](#api-reference)
5. [Database Schema](#database-schema)
6. [Security](#security)
7. [Deployment](#deployment)
8. [Troubleshooting](#troubleshooting)

---

## 🎯 Overview

**GMAO Carrière Pro** is an enterprise-grade Computerized Maintenance Management System (CMMS) designed specifically for:
- Open-pit mining operations
- Quarry management
- Heavy equipment fleets
- Industrial maintenance teams

### Core Capabilities
- ✅ **CMMS/GMAO**: Work order management, preventive maintenance
- ✅ **EAM**: Full asset lifecycle management
- ✅ **IoT Integration**: Real-time sensor monitoring
- ✅ **Predictive Maintenance**: AI-driven failure prediction (ready for integration)
- ✅ **Multi-Site**: Support for multiple operational sites
- ✅ **Mobile-Ready**: Optimized for field technicians

---

## 🏛️ Architecture

### Technology Stack
| Layer | Technology |
|-------|------------|
| **Backend** | NestJS (Node.js), TypeScript |
| **Database** | PostgreSQL 14+ |
| **Cache** | Redis (optional) |
| **Auth** | JWT + Refresh Tokens |
| **Documentation** | Swagger/OpenAPI |
| **Containerization** | Docker, Kubernetes-ready |

### Module Structure
```
apps/api/src/
├── auth/              # Authentication & Authorization
├── users/             # User management & roles
├── sites/             # Multi-site management
├── equipment/         # Asset & equipment management
├── work-orders/       # Work order engine (Core CMMS)
├── maintenance-plans/ # Preventive/Predictive scheduling
├── inventory/         # Spare parts & suppliers
├── iot/               # IoT data ingestion
└── analytics/         # KPIs & reporting (stub)
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 20+
- PostgreSQL 14+
- npm or yarn
- Docker (optional)

### 1. Installation

```bash
# Navigate to project
cd gmao-carriere-pro/apps/api

# Install dependencies
npm install
```

### 2. Environment Configuration

Create a `.env` file in `apps/api/`:

```env
# Application
NODE_ENV=development
PORT=3000
API_PREFIX=api/v1

# Database
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=your_secure_password
DB_NAME=gmao_carriere_pro

# JWT Secrets (Change these in production!)
JWT_SECRET=your-super-secret-jwt-key-min-32-chars
JWT_EXPIRATION=15m
REFRESH_SECRET=your-super-secret-refresh-key-min-32-chars
REFRESH_EXPIRATION=7d

# Optional: Redis
REDIS_HOST=localhost
REDIS_PORT=6379
```

### 3. Database Setup

```sql
-- Create database
CREATE DATABASE gmao_carriere_pro;

-- Create user (optional)
CREATE USER gmao_user WITH PASSWORD 'your_secure_password';
GRANT ALL PRIVILEGES ON DATABASE gmao_carriere_pro TO gmao_user;
```

### 4. Run Migrations & Start

```bash
# Run schema synchronization (TypeORM auto-sync in dev)
npm run start:dev

# Access Swagger UI
http://localhost:3000/api/docs
```

### 5. Default Admin Account

After first startup, create admin user via API:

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

---

## 📡 API Reference

### Authentication Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/auth/register` | Register new user |
| POST | `/auth/login` | Login (returns JWT) |
| POST | `/auth/refresh` | Refresh access token |
| POST | `/auth/logout` | Logout (invalidate token) |
| GET | `/auth/profile` | Get current user profile |

### Equipment Management

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/equipment` | List all equipment |
| GET | `/equipment/:id` | Get equipment details |
| POST | `/equipment` | Create new equipment |
| PUT | `/equipment/:id` | Update equipment |
| DELETE | `/equipment/:id` | Delete equipment |
| GET | `/equipment/:id/history` | Get maintenance history |
| POST | `/equipment/:id/status` | Update status |

### Work Orders

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/work-orders` | List work orders (with filters) |
| GET | `/work-orders/:id` | Get WO details |
| POST | `/work-orders` | Create new WO |
| PUT | `/work-orders/:id` | Update WO |
| POST | `/work-orders/:id/assign` | Assign technician |
| POST | `/work-orders/:id/start` | Start work |
| POST | `/work-orders/:id/complete` | Complete work |
| POST | `/work-orders/:id/close` | Close WO |
| GET | `/work-orders/stats/kpi` | Get KPIs (MTTR, MTBF) |

### Inventory

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/inventory/parts` | List spare parts |
| POST | `/inventory/parts` | Add new part |
| PUT | `/inventory/parts/:id` | Update part |
| POST | `/inventory/parts/:id/stock` | Update stock level |
| GET | `/inventory/suppliers` | List suppliers |
| POST | `/inventory/orders` | Create purchase order |

### IoT Integration

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/iot/data` | Ingest sensor data |
| GET | `/iot/equipment/:id` | Get sensor history |
| POST | `/iot/alerts/configure` | Configure alert thresholds |

### Example: Create Work Order

```bash
curl -X POST http://localhost:3000/api/v1/work-orders \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "equipmentId": 1,
    "type": "CORRECTIVE",
    "priority": "HIGH",
    "title": "Hydraulic leak detected",
    "description": "Major hydraulic fluid leak on excavator boom",
    "reportedBy": 2
  }'
```

---

## 🗄️ Database Schema

### Core Entities

#### Users
```sql
id, username, email, password_hash, role, 
first_name, last_name, phone, site_id,
skills[], certifications[], is_active, created_at
```

#### Sites
```sql
id, code, name, type, address, city, country,
latitude, longitude, contact_email, contact_phone,
is_active, created_at
```

#### Equipment
```sql
id, code, name, type, site_id, area, section,
status, priority, manufacturer, model, serial_number,
purchase_date, warranty_end, installation_date,
last_maintenance, next_maintenance, uptime_hours,
metadata JSONB, created_at
```

#### Work Orders
```sql
id, code, equipment_id, type, priority, status,
title, description, reported_by, assigned_to,
approved_by, planned_start, planned_end,
actual_start, actual_end, labor_hours, parts_cost,
total_cost, resolution_notes, attachments[],
created_at, updated_at
```

#### Maintenance Plans
```sql
id, equipment_id, type, title, description,
interval_type, interval_value, next_due_date,
last_executed, is_active, trigger_conditions JSONB,
created_at
```

#### Inventory Parts
```sql
id, code, name, category, description,
current_stock, min_stock, max_stock, unit,
unit_price, supplier_id, location, reorder_point,
is_critical, last_ordered, created_at
```

#### IoT Data
```sql
id, equipment_id, sensor_type, sensor_id,
value, unit, timestamp, quality, metadata JSONB
```

---

## 🔐 Security

### Authentication Flow
1. User logs in with credentials
2. Server validates and returns:
   - Access Token (15 min expiry)
   - Refresh Token (7 day expiry)
3. Client includes Access Token in `Authorization: Bearer <token>` header
4. On expiry, use Refresh Token to get new Access Token

### Role-Based Access Control (RBAC)

| Role | Permissions |
|------|-------------|
| **SUPER_ADMIN** | Full system access, all sites |
| **SITE_ADMIN** | Full access to assigned site(s) |
| **MAINTENANCE_MANAGER** | Manage WOs, plans, team |
| **SUPERVISOR** | View all, assign WOs, approve |
| **TECHNICIAN** | View assigned WOs, update status |
| **OPERATOR** | Report issues, view equipment |
| **VIEWER** | Read-only access |

### Security Features
- ✅ Password hashing (bcrypt, 10 rounds)
- ✅ JWT token encryption
- ✅ CORS configuration
- ✅ Helmet headers
- ✅ Rate limiting ready
- ✅ Audit logging (all mutations)
- ✅ Input validation (class-validator)

---

## 🚢 Deployment

### Docker Deployment

Create `docker-compose.yml`:

```yaml
version: '3.8'

services:
  api:
    build: ./apps/api
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - DB_HOST=db
      - DB_USERNAME=postgres
      - DB_PASSWORD=${DB_PASSWORD}
      - JWT_SECRET=${JWT_SECRET}
    depends_on:
      - db
    restart: unless-stopped

  db:
    image: postgres:14-alpine
    volumes:
      - postgres_data:/var/lib/postgresql/data
    environment:
      - POSTGRES_DB=gmao_carriere_pro
      - POSTGRES_USER=postgres
      - POSTGRES_PASSWORD=${DB_PASSWORD}
    restart: unless-stopped

  redis:
    image: redis:alpine
    ports:
      - "6379:6379"
    restart: unless-stopped

volumes:
  postgres_data:
```

### Kubernetes (Production)

```yaml
# k8s/deployment.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: gmao-api
spec:
  replicas: 3
  selector:
    matchLabels:
      app: gmao-api
  template:
    metadata:
      labels:
        app: gmao-api
    spec:
      containers:
      - name: api
        image: gmao-carriere-pro:latest
        ports:
        - containerPort: 3000
        env:
        - name: DB_HOST
          valueFrom:
            secretKeyRef:
              name: db-secret
              key: host
---
apiVersion: v1
kind: Service
metadata:
  name: gmao-api-service
spec:
  selector:
    app: gmao-api
  ports:
  - port: 80
    targetPort: 3000
  type: LoadBalancer
```

### Environment Variables (Production)

```env
NODE_ENV=production
PORT=3000

# Database (Use connection pooling in prod)
DB_HOST=prod-db.cluster-xxx.us-east-1.rds.amazonaws.com
DB_PORT=5432
DB_USERNAME=gmao_prod
DB_PASSWORD=<secure-secret>
DB_NAME=gmao_carriere_pro
DB_SSL=true

# JWT (Use strong secrets, 64+ chars)
JWT_SECRET=<generate-with-crypto-random>
JWT_EXPIRATION=15m
REFRESH_SECRET=<generate-with-crypto-random>
REFRESH_EXPIRATION=7d

# Monitoring
ENABLE_METRICS=true
LOG_LEVEL=warn
```

---

## 🔧 Troubleshooting

### Common Issues

#### 1. Database Connection Failed
```
Error: connect ECONNREFUSED 127.0.0.1:5432
```
**Solution:**
- Ensure PostgreSQL is running: `sudo systemctl status postgresql`
- Check credentials in `.env`
- Verify database exists: `psql -U postgres -l`

#### 2. JWT Token Expired
```
UnauthorizedException: Token expired
```
**Solution:**
- Use refresh token endpoint: `POST /auth/refresh`
- Increase `JWT_EXPIRATION` in development (not recommended for prod)

#### 3. Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::3000
```
**Solution:**
```bash
# Find process using port 3000
lsof -i :3000

# Kill process
kill -9 <PID>

# Or change PORT in .env
PORT=3001
```

#### 4. TypeORM Sync Errors
```
QueryFailedError: relation "users" does not exist
```
**Solution:**
- Ensure `synchronize: true` in development (TypeORM config)
- In production, use migrations instead
- Restart application after schema changes

#### 5. Memory Issues
```
FATAL ERROR: CALL_AND_RETRY_LAST Allocation failed
```
**Solution:**
- Increase Node.js memory limit:
```bash
export NODE_OPTIONS="--max-old-space-size=4096"
npm run start:dev
```

### Logs & Debugging

Enable verbose logging:
```env
LOG_LEVEL=debug
```

View TypeORM queries:
```typescript
// In typeorm.config.ts
logging: ['query', 'error', 'schema']
```

---

## 📈 Performance Optimization

### Database Indexes
```sql
-- Recommended indexes for production
CREATE INDEX idx_equipment_site ON equipment(site_id);
CREATE INDEX idx_equipment_status ON equipment(status);
CREATE INDEX idx_wo_equipment ON work_orders(equipment_id);
CREATE INDEX idx_wo_status ON work_orders(status);
CREATE INDEX idx_wo_assigned ON work_orders(assigned_to);
CREATE INDEX idx_iot_equipment_time ON iot_data(equipment_id, timestamp DESC);
```

### Caching Strategy
- Cache frequently accessed equipment lists (Redis, 5 min TTL)
- Cache user sessions (Redis, session lifetime)
- Cache KPI calculations (Redis, 1 hour TTL)

### API Rate Limiting
```typescript
// Example rate limit configuration
@UseGuards(ThrottlerGuard)
@Throttle(10, 60) // 10 requests per minute
```

---

## 🧪 Testing

### Run Tests
```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov
```

### Example Test
```typescript
// work-orders.service.spec.ts
describe('WorkOrdersService', () => {
  it('should create a work order', async () => {
    const dto: CreateWorkOrderDto = {
      equipmentId: 1,
      type: 'CORRECTIVE',
      priority: 'HIGH',
      title: 'Test WO',
    };
    
    const result = await service.create(dto);
    expect(result.status).toBe('DRAFT');
  });
});
```

---

## 📱 Mobile App Integration

The API is designed to support mobile clients:

### Offline-First Support
- All endpoints support pagination
- ETag headers for caching
- Last-Modified headers for sync

### QR Code Scanning
```bash
GET /equipment/qr/:qrCode
# Returns equipment details for scanned QR
```

### Photo Upload
```bash
POST /work-orders/:id/attachments
Content-Type: multipart/form-data

# Supports images, PDFs, documents
# Max size: 10MB per file
```

---

## 🔮 Future Enhancements (Roadmap)

### Phase 4: AI & Predictive Maintenance
- [ ] Failure prediction models (Python/FastAPI microservice)
- [ ] Remaining Useful Life (RUL) calculation
- [ ] Anomaly detection for IoT streams
- [ ] Recommendation engine for maintenance actions

### Phase 5: Enterprise Integration
- [ ] SAP PM integration (RFC/BAPI)
- [ ] Oracle EAM connector
- [ ] ERP financial sync
- [ ] Advanced reporting (PowerBI/Tableau)

### Phase 6: Advanced Features
- [ ] Real-time WebSocket updates
- [ ] GPS fleet tracking integration
- [ ] Augmented Reality (AR) maintenance guides
- [ ] Voice commands for hands-free operation

---

## 📞 Support & Contact

For enterprise support, customization, or deployment assistance:

- **Documentation**: `/api/docs` (Swagger UI)
- **Health Check**: `/health`
- **Metrics**: `/metrics` (Prometheus format)

---

## 📄 License

Proprietary - All rights reserved.

---

*Built with ❤️ for the mining industry*  
*GMAO Carrière Pro v1.0.0*
