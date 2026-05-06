# Valor Lift Services Management System

A complete, production-ready web application for managing AMC (Annual Maintenance Contracts), lift breakdowns, installations, and client relationships for Valor Lift Services Pvt Ltd.

![Status](https://img.shields.io/badge/Status-Production%20Ready-brightgreen)
![License](https://img.shields.io/badge/License-Apache%202.0-blue)
![Java Version](https://img.shields.io/badge/Java-17-orange)
![React Version](https://img.shields.io/badge/React-18-blue)
![MySQL](https://img.shields.io/badge/MySQL-8.0-blue)

## 🎯 Overview

This is a complete SaaS-style management system for lift service companies with:
- **Backend**: Spring Boot 3.2 REST APIs with JWT authentication
- **Frontend**: Modern React.js dashboard with Tailwind CSS
- **Database**: MySQL with comprehensive schema
- **Features**: AMC management, breakdown tracking, installations, real-time notifications
- **Deployment**: Production-ready with Docker and cloud deployment guides

## ✨ Key Features

### 📊 Dashboard
- Real-time KPI metrics (Total Clients, Active AMC, Pending Breakdowns, Installations)
- Interactive charts (Service trends, AMC vs Breakdown ratio)
- Quick action buttons
- Responsive design

### 👥 Client Management
- Complete CRUD operations
- Search and filter capabilities
- Pagination support
- Status tracking (Active, Inactive, Suspended)
- Service history

### 📋 AMC (Annual Maintenance Contracts)
- Auto-calculated 12 + 1 months contracts
- Expiry alert system
- Coverage type management (Basic, Standard, Premium)
- Status tracking and renewal management

### 🔧 Breakdown Service
- Real-time complaint ticket creation
- Technician assignment with workload tracking
- Status updates (Pending → In Progress → Completed)
- Resolution notes and spare parts tracking
- Response time and resolution time metrics

### 📦 Installation Management
- Track new lift installations
- Progress percentage tracking
- Status management (Planned, Ongoing, Completed, On Hold)
- Contractor and project details
- Completion notes

### 👨‍💼 Technician Management
- Role-based access control
- Availability status tracking
- Workload management
- Specialization and skill tags
- Verification system

### 🔐 Authentication & Security
- JWT-based authentication
- Role-based access control (Admin, Technician, Client)
- Secure password handling with BCrypt
- Token refresh mechanism
- Protected API endpoints

### 📧 Notifications
- AMC expiry alerts
- Breakdown assignment notifications
- Installation update alerts
- Email integration (SMTP)
- In-app notifications

## 🛠️ Tech Stack

### Backend
- **Framework**: Spring Boot 3.2.3
- **Language**: Java 17
- **Database**: MySQL 8.0+
- **ORM**: Spring Data JPA (Hibernate)
- **Authentication**: JWT (jjwt)
- **API Docs**: Swagger/OpenAPI 3.0
- **Build**: Maven 3.8+

### Frontend
- **Framework**: React 18
- **Routing**: React Router v6
- **State Management**: Redux Toolkit
- **Styling**: Tailwind CSS 3
- **HTTP Client**: Axios
- **Charts**: Recharts
- **Icons**: Lucide React
- **Build**: Vite
- **Notifications**: React Hot Toast

### DevOps
- **Containerization**: Docker
- **Cloud Platforms**: AWS, Render, Vercel, Netlify
- **CI/CD**: GitHub Actions
- **Database**: MySQL RDS / Self-hosted

## 📁 Project Structure

```
valor-lift-services/
├── backend/                      # Spring Boot API
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/valorlift/
│   │   │   │   ├── entity/       # JPA entities
│   │   │   │   ├── controller/   # REST controllers
│   │   │   │   ├── service/      # Business logic
│   │   │   │   ├── repository/   # Data access
│   │   │   │   ├── dto/          # Data transfer objects
│   │   │   │   ├── config/       # Configuration
│   │   │   │   ├── security/     # JWT & security
│   │   │   │   └── exception/    # Exception handling
│   │   │   └── resources/        # Configuration files
│   │   └── test/                 # Unit tests
│   ├── pom.xml                   # Maven dependencies
│   ├── README.md                 # Backend documentation
│   └── .gitignore
│
├── frontend/                     # React UI
│   ├── src/
│   │   ├── api/                  # API client
│   │   ├── components/           # Reusable components
│   │   ├── pages/                # Page components
│   │   ├── store/                # Redux store
│   │   ├── hooks/                # Custom hooks
│   │   ├── utils/                # Utility functions
│   │   ├── App.jsx               # Root component
│   │   ├── main.jsx              # Entry point
│   │   └── index.css             # Global styles
│   ├── index.html
│   ├── vite.config.js            # Vite configuration
│   ├── tailwind.config.js        # Tailwind configuration
│   ├── package.json
│   ├── README.md                 # Frontend documentation
│   └── .gitignore
│
├── database/
│   ├── valor_lift_schema.sql     # Complete database schema
│   └── README.md
│
└── docs/
    ├── DEPLOYMENT.md             # Deployment guide
    ├── Postman_Collection.json   # API testing
    ├── API_DOCUMENTATION.md      # API reference
    └── ARCHITECTURE.md           # System architecture

```

## 🚀 Quick Start

### Prerequisites
- Java 17+
- Node.js 18+
- MySQL 8.0+
- Maven 3.8+
- npm 9+

### Backend Setup

```bash
# 1. Navigate to backend
cd backend

# 2. Create database
mysql -u root -p < ../database/valor_lift_schema.sql

# 3. Configure application.properties
# Edit: src/main/resources/application.properties
# Update database credentials, JWT secret, etc.

# 4. Build and run
mvn clean install
mvn spring-boot:run
```

Server starts on `http://localhost:8080`

Access Swagger UI: `http://localhost:8080/api/swagger-ui.html`

### Frontend Setup

```bash
# 1. Navigate to frontend
cd frontend

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

Application opens on `http://localhost:3000`

### Default Login Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@valorlift.com | password |
| Technician | raj.patel@valorlift.com | password |
| Client | client@corporation.com | password |

## 📚 Documentation

### For Developers
- [Backend README](./backend/README.md) - Spring Boot setup and API documentation
- [Frontend README](./frontend/README.md) - React setup and component documentation
- [Database Schema](./database/valor_lift_schema.sql) - Complete SQL schema

### For DevOps/Deployment
- [Deployment Guide](./docs/DEPLOYMENT.md) - Complete deployment instructions for all platforms
- [Architecture Overview](./docs/ARCHITECTURE.md) - System design and architecture
- [Postman Collection](./docs/Postman_Collection.json) - API testing collection

### API Documentation
- **Interactive Swagger UI**: http://localhost:8080/api/swagger-ui.html
- **OpenAPI JSON**: http://localhost:8080/api/v3/api-docs

## 📊 Database Schema

### Key Tables
- **users** - Authentication & user management
- **clients** - Client company details
- **technicians** - Technician profiles
- **amc_contracts** - Annual maintenance contracts with auto 12+1 months
- **breakdowns** - Service complaints and tracking
- **installations** - New lift installation projects
- **notifications** - User notifications
- **email_queue** - Async email queue
- **activity_logs** - Audit trail

See [complete schema](./database/valor_lift_schema.sql)

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/refresh` - Refresh JWT token

### Clients
- `GET /api/clients` - Get all clients (paginated)
- `POST /api/clients` - Create client
- `GET /api/clients/{id}` - Get client details
- `PUT /api/clients/{id}` - Update client
- `DELETE /api/clients/{id}` - Delete client
- `GET /api/clients/search` - Search clients

### AMC Contracts
- `GET /api/amc-contracts` - Get all contracts
- `POST /api/amc-contracts` - Create contract
- `GET /api/amc-contracts/expiring/list` - Get expiring contracts
- `POST /api/amc-contracts/check-expiry` - Check expiry and send alerts

### Breakdowns
- `GET /api/breakdowns` - Get all breakdowns
- `POST /api/breakdowns` - Create breakdown
- `PUT /api/breakdowns/{id}/assign` - Assign technician
- `PUT /api/breakdowns/{id}/status` - Update status
- `PUT /api/breakdowns/{id}/resolution` - Add resolution notes

### Dashboard
- `GET /api/dashboard/kpi` - Get KPI metrics

Complete API documentation available in Swagger UI.

## 🧪 Testing

### Backend Tests
```bash
mvn test
```

### API Testing
Import `docs/Postman_Collection.json` into Postman for pre-configured API requests.

### Frontend Tests
```bash
npm run lint
```

## 🚢 Deployment

### Quick Deploy Options

**Render (Recommended for beginners)**
```bash
# See docs/DEPLOYMENT.md for detailed steps
```

**Vercel (Frontend)**
- Connect GitHub repository
- Auto-deploy on push to main

**AWS**
- EC2 for backend
- RDS for database
- S3 + CloudFront for frontend

See [Deployment Guide](./docs/DEPLOYMENT.md) for detailed instructions for all platforms.

## 🔒 Security Features

- ✅ JWT authentication with refresh tokens
- ✅ Password encryption with BCrypt
- ✅ CORS configuration
- ✅ Role-based access control (RBAC)
- ✅ Input validation with annotations
- ✅ Global exception handling
- ✅ SQL injection prevention (JPA)
- ✅ HTTPS/SSL support
- ✅ Environment variable configuration for secrets

## 📈 Performance Optimizations

- Connection pooling (HikariCP)
- Query optimization with proper indexing
- Pagination for large datasets
- Caching strategies
- Lazy loading in React
- Bundle optimization with Vite
- CDN support for static assets

## 🐛 Troubleshooting

### Common Issues

**Backend won't start**
- Check MySQL is running: `mysql -u root -p`
- Verify database credentials in `application.properties`
- Check port 8080 is not in use

**Frontend CORS errors**
- Update `SecurityConfig.java` with correct frontend URL
- Clear browser cache
- Restart both servers

**API requests failing**
- Verify token is valid
- Check Authorization header format
- Ensure backend is running and accessible

**Database connection failed**
- Verify MySQL service is running
- Check database exists: `show databases;`
- Verify credentials in application.properties

See [Backend README](./backend/README.md) for more troubleshooting.

## 📞 Support

- **Documentation**: See `docs/` folder
- **API Docs**: http://localhost:8080/api/swagger-ui.html
- **Issues**: Create GitHub issue
- **Email**: support@valorlift.com

## 🤝 Contributing

Contributions are welcome! Please:
1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📝 Code Quality

- **Backend**: Clean architecture (Controller → Service → Repository)
- **Frontend**: Component-based architecture
- **Database**: Normalized schema with proper indexes
- **Documentation**: Comprehensive code comments
- **Testing**: Unit tests for critical paths

## 📄 License

This project is licensed under the Apache License 2.0 - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Spring Boot team for excellent framework
- React community for amazing tools
- All contributors and testers

## 📋 Checklist

- [x] Database schema with all tables
- [x] Spring Boot backend with REST APIs
- [x] JWT authentication
- [x] React frontend with modern UI
- [x] Redux state management
- [x] Swagger/OpenAPI documentation
- [x] Role-based access control
- [x] Email notification system
- [x] Deployment guides
- [x] Postman collection
- [x] Comprehensive documentation

## 🎉 Features Coming Soon

- [ ] Mobile app (React Native)
- [ ] Advanced analytics and reports
- [ ] Real-time notifications with WebSocket
- [ ] AI-based workload optimization
- [ ] Payment integration
- [ ] Multi-tenant support
- [ ] Data export (PDF, Excel)
- [ ] Two-factor authentication
- [ ] SMS notifications

---

**Built with ❤️ for Valor Lift Services**

**Version**: 1.0.0  
**Last Updated**: 2026-04-29  
**Status**: Production Ready ✅
