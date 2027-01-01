# 🚀 Quick Start Guide - GMAO Carrière Pro

Get your enterprise CMMS running in 5 minutes!

## Option 1: Docker Compose (Recommended) ⭐

### Prerequisites
- Docker & Docker Compose installed
- At least 2GB free disk space

### Steps

```bash
# 1. Navigate to project root
cd /workspace/gmao-carriere-pro

# 2. Start all services (Database + Redis + API)
docker-compose up -d

# 3. Wait for services to be healthy (about 30 seconds)
docker-compose ps

# 4. View logs
docker-compose logs -f api

# 5. Access Swagger UI
# Open browser: http://localhost:3000/api/docs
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

### Login

```bash
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "password": "Admin@123!"
  }'
```

Response will include JWT token for authenticated requests.

### Stop Services

```bash
docker-compose down
```

### Reset Database

```bash
docker-compose down -v  # Removes volumes
docker-compose up -d    # Fresh start
```

---

## Option 2: Local Development

### Prerequisites
- Node.js 20+
- PostgreSQL 14+
- npm or yarn

### Steps

```bash
# 1. Install dependencies
cd /workspace/gmao-carriere-pro/apps/api
npm install

# 2. Create .env file
cp .env.example .env
# Edit .env with your database credentials

# 3. Create PostgreSQL database
createdb gmao_carriere_pro

# 4. Start development server
npm run start:dev

# 5. Access Swagger UI
# Open browser: http://localhost:3000/api/docs
```

---

## 📋 Default Credentials

After creating admin user:
- **Username**: admin
- **Password**: Admin@123!
- **Role**: SUPER_ADMIN

---

## 🔗 Useful URLs

| Service | URL | Description |
|---------|-----|-------------|
| **API Docs** | http://localhost:3000/api/docs | Swagger UI |
| **Health Check** | http://localhost:3000/health | System status |
| **API Base** | http://localhost:3000/api/v1 | REST API |

---

## 🧪 Test the API

### Get Equipment List
```bash
curl http://localhost:3000/api/v1/equipment
```

### Create Work Order (requires auth)
```bash
# First, get token from login response
TOKEN="your-jwt-token-here"

curl -X POST http://localhost:3000/api/v1/work-orders \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "equipmentId": 1,
    "type": "CORRECTIVE",
    "priority": "HIGH",
    "title": "Test work order",
    "description": "Testing the system"
  }'
```

---

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Change port in docker-compose.yml
ports:
  - "3001:3000"  # Use 3001 instead
```

### Database Connection Failed
```bash
# Check if DB is running
docker-compose ps db

# View DB logs
docker-compose logs db
```

### API Won't Start
```bash
# View API logs
docker-compose logs api

# Rebuild containers
docker-compose up -d --build
```

---

## 📱 Next Steps

1. **Explore Swagger UI**: http://localhost:3000/api/docs
2. **Create Users**: Add technicians, supervisors, managers
3. **Add Sites**: Configure your mining/quarry sites
4. **Register Equipment**: Add excavators, trucks, crushers
5. **Create Work Orders**: Start managing maintenance
6. **Set Maintenance Plans**: Schedule preventive maintenance

---

## 📚 Full Documentation

See `DOCUMENTATION.md` for complete API reference, deployment guides, and troubleshooting.

---

*Happy maintaining! 🏗️🔧*
