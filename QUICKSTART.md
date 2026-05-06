# Quick Start Guide - Valor Lift Services

Get up and running with Valor Lift Services in 10 minutes!

## ⚡ 5-Minute Quick Start

### Prerequisites
- Java 17+ ([Download](https://www.oracle.com/java/technologies/downloads/))
- Node.js 18+ ([Download](https://nodejs.org/))
- MySQL 8.0+ ([Download](https://www.mysql.com/downloads/))
- Git ([Download](https://git-scm.com/))

### Step 1: Clone Repository (1 min)

```bash
git clone https://github.com/your-repo/valor-lift-services.git
cd valor-lift-services
```

### Step 2: Setup Database (2 min)

```bash
# Open MySQL command line
mysql -u root -p

# Create database
CREATE DATABASE valor_lift_db;
USE valor_lift_db;

# Import schema
source database/valor_lift_schema.sql;

# Verify tables created
SHOW TABLES;
```

Or use single command:
```bash
mysql -u root -p valor_lift_db < database/valor_lift_schema.sql
```

### Step 3: Start Backend (1 min)

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

Backend will start on: `http://localhost:8080/api`

Check health: `http://localhost:8080/api/health`

### Step 4: Start Frontend (1 min)

In a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend will start on: `http://localhost:3000`

### Step 5: Login & Explore (1 min)

**Access the application:**
- URL: `http://localhost:3000`
- Username: `admin@valorlift.com`
- Password: `password`

---

## 📁 Project Structure Overview

```
valor-lift-services/
├── backend/                # Spring Boot REST API
│   ├── src/main/java/...
│   ├── pom.xml            # Maven dependencies
│   └── README.md          # Backend details
│
├── frontend/              # React.js Dashboard
│   ├── src/
│   ├── package.json       # npm dependencies
│   └── README.md          # Frontend details
│
├── database/
│   └── valor_lift_schema.sql  # Database schema
│
├── docs/
│   ├── DEPLOYMENT.md      # Deployment guide
│   ├── ARCHITECTURE.md    # System design
│   ├── API_DOCUMENTATION.md
│   └── Postman_Collection.json
│
└── README.md             # Main documentation
```

---

## 🔑 Default Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | `admin@valorlift.com` | `password` |
| Technician | `raj.patel@valorlift.com` | `password` |
| Client | `client@corporation.com` | `password` |

---

## 🌐 Access URLs

| Component | URL |
|-----------|-----|
| **Frontend** | http://localhost:3000 |
| **Backend API** | http://localhost:8080/api |
| **API Docs (Swagger)** | http://localhost:8080/api/swagger-ui.html |
| **Database** | localhost:3306 |

---

## 📚 Key Features

### Dashboard
- Real-time KPI metrics
- Service trend charts
- AMC vs Breakdown insights

### Client Management
- Add/Edit/Delete clients
- Search by company name, email, city
- Pagination support

### AMC Contracts
- Auto-calculated 12+1 month contracts
- Expiry alert tracking
- Status management

### Breakdown Service
- Complaint ticket creation
- Technician assignment
- Status tracking & resolution notes

### Technician Portal
- Job assignments
- Availability status
- Workload tracking

---

## 🛠️ Common Tasks

### Add a New Client

1. Go to **Clients** page
2. Click **"New Client"** button
3. Fill in company details
4. Click **Create**

### Create AMC Contract

1. Go to **AMC Contracts** page
2. Click **"New Contract"** button
3. Enter contract details
4. End date auto-calculates as Start Date + 12 months + Additional months
5. Click **Create**

### Report a Breakdown

1. Go to **Breakdowns** page
2. Click **"New Breakdown"** button
3. Select client and AMC contract
4. Describe the issue
5. Set priority (CRITICAL/HIGH/MEDIUM/LOW)
6. Click **Create**

### Assign Technician

1. Go to **Breakdowns** page
2. Find the ticket
3. Click **Assign** button
4. Select technician
5. Confirm assignment

---

## 🐛 Troubleshooting

### Backend won't start

**Error:** `Unable to open JDBC Connection`

**Solution:**
```bash
# Verify MySQL is running
mysql -u root -p -e "SELECT 1;"

# Check database exists
mysql -u root -p -e "SHOW DATABASES;" | grep valor
```

### Frontend CORS error

**Error:** `Access to XMLHttpRequest blocked by CORS policy`

**Solution:**
- Ensure backend is running on port 8080
- Check `SecurityConfig.java` CORS configuration
- Restart both servers

### Login fails

**Error:** `Invalid credentials`

**Solution:**
- Verify credentials are correct
- Check database was imported: `USE valor_lift_db; SELECT * FROM users;`
- Try admin/raj.patel/client

### Port already in use

**Error:** `Address already in use`

**Solution:**
```bash
# Find process on port 3000 or 8080
# Windows
netstat -ano | findstr :3000

# Mac/Linux
lsof -i :3000

# Kill process
kill -9 <PID>
```

---

## 📖 Full Documentation

### For Developers
- [Backend README](./backend/README.md) - Spring Boot setup, project structure, API endpoints
- [Frontend README](./frontend/README.md) - React setup, component documentation, state management
- [API Documentation](./docs/API_DOCUMENTATION.md) - Complete API reference

### For DevOps
- [Deployment Guide](./docs/DEPLOYMENT.md) - Deploy to AWS, Render, Vercel, etc.
- [Architecture](./docs/ARCHITECTURE.md) - System design, data flow, scaling strategy

### For QA/Testing
- [Postman Collection](./docs/Postman_Collection.json) - Import for API testing
- Load into Postman for pre-configured API requests

---

## 🚀 Next Steps

### Local Development
1. ✅ Backend running on port 8080
2. ✅ Frontend running on port 3000
3. ✅ Logged in as admin
4. → Explore Dashboard
5. → Create sample clients
6. → Create AMC contracts
7. → Test breakdown workflow

### Ready to Deploy?
- See [Deployment Guide](./docs/DEPLOYMENT.md)
- Options: AWS, Render, Vercel, Netlify, Docker

### Want to Customize?
- Backend: Modify Spring Boot controllers and services
- Frontend: Edit React components in `src/pages/`
- Database: Update schema in `valor_lift_schema.sql`

---

## 📊 Sample Data

Database comes pre-populated with:
- 1 Admin user
- 3 Technician profiles
- 3 Sample clients
- 3 AMC contracts (13-month terms)
- 3 Breakdown tickets
- 2 Installation projects

Login as admin to see existing data.

---

## 🔐 Security Notes

### Development
- JWT secret: `your-secret-key-change-in-production`
- Credentials stored in `application.properties`

### Production
- Change JWT secret in `.env` file
- Use environment variables for all secrets
- Enable HTTPS
- Configure firewall rules
- Regular security audits

See [Deployment Guide](./docs/DEPLOYMENT.md) for production setup.

---

## 📈 Performance Tips

### Frontend
- Uses Vite for fast builds
- Optimized with code splitting
- Lazy loading of routes
- Redux for efficient state management

### Backend
- Connection pooling (HikariCP)
- Database indexes on frequently queried fields
- Pagination for large result sets
- Response caching where appropriate

### Database
- Composite indexes on multi-column queries
- Proper table relationships
- Regular query optimization

---

## 🆘 Support

### Getting Help

1. **Check Logs**
   ```bash
   # Backend logs (terminal where mvn spring-boot:run runs)
   # Frontend logs (browser console F12)
   ```

2. **Read Documentation**
   - [API Docs](./docs/API_DOCUMENTATION.md)
   - [Architecture](./docs/ARCHITECTURE.md)
   - Code comments in source files

3. **Debug Steps**
   - Verify all prerequisites are installed
   - Check all services are running
   - Verify database connection
   - Check network connectivity

4. **Common Issues**
   - Port conflicts → Kill process on port
   - Database not imported → Re-run schema.sql
   - Token expired → Login again
   - CORS errors → Check SecurityConfig

---

## ✅ Verification Checklist

- [ ] Java 17+ installed: `java -version`
- [ ] Node.js 18+ installed: `node -v`
- [ ] MySQL running: `mysql -u root -p`
- [ ] Database created: `mysql -u root -p valor_lift_db`
- [ ] Backend starts: `mvn spring-boot:run`
- [ ] Frontend starts: `npm run dev`
- [ ] Can login: http://localhost:3000
- [ ] Dashboard loads: See KPI metrics
- [ ] Can access clients: http://localhost:3000/clients
- [ ] Swagger docs open: http://localhost:8080/api/swagger-ui.html

---

## 📱 Application Features

### Role-Based Features

**Admin Features:**
- Client management (CRUD)
- AMC contract management
- Technician management
- All reports and analytics
- System configuration

**Technician Features:**
- View assigned breakdowns
- Update breakdown status
- Add resolution notes
- View schedule and workload

**Client Features:**
- View own breakdowns
- View own AMC contracts
- Report new issues
- Track installation progress

---

## 🎯 Learning Path

1. **Understand the flow**
   - Read main [README.md](./README.md)
   - Review [ARCHITECTURE.md](./docs/ARCHITECTURE.md)

2. **Explore the code**
   - Backend: Start with `AuthController.java`
   - Frontend: Start with `LoginPage.jsx`

3. **Try the API**
   - Use Postman collection
   - Test each endpoint manually
   - Check responses in browser DevTools

4. **Customize**
   - Add new pages
   - Create new database tables
   - Add new API endpoints
   - Update UI styling

---

## 📞 Contact & Support

- **Email**: support@valorlift.com
- **Documentation**: See `docs/` folder
- **Issues**: Create GitHub issue
- **Questions**: Check README files

---

## 🎉 Ready!

You now have a complete, production-ready application running locally. 

**Next step:** Explore the dashboard and try all features!

---

**Version**: 1.0.0  
**Last Updated**: 2026-04-29  
**Status**: ✅ Production Ready
