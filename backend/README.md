# Valor Lift Services - Backend API

Production-ready Spring Boot REST API for Valor Lift Services management system.

## 🚀 Tech Stack

- **Framework**: Spring Boot 3.2.3
- **Language**: Java 17
- **Database**: MySQL 8.0+
- **Authentication**: JWT (JSON Web Tokens)
- **ORM**: Spring Data JPA (Hibernate)
- **Build Tool**: Maven 3.8+
- **API Documentation**: Swagger/OpenAPI 3.0

## 📋 Prerequisites

- Java 17 or higher
- Maven 3.8+
- MySQL Server 8.0+
- Git

## 🔧 Installation & Setup

### 1. Clone the Repository

```bash
cd valor-lift-services/backend
```

### 2. Configure Database

Create MySQL database:

```sql
mysql -u root -p < ../database/valor_lift_schema.sql
```

### 3. Configure Application Properties

Edit `src/main/resources/application.properties`:

```properties
# Database Configuration
spring.datasource.url=jdbc:mysql://localhost:3306/valor_lift_db
spring.datasource.username=root
spring.datasource.password=your-password

# JWT Configuration
jwt.secret=your-very-secret-key-should-be-256-bits-or-longer

# Mail Configuration (Optional)
spring.mail.username=your-email@gmail.com
spring.mail.password=your-app-password
```

### 4. Build Project

```bash
mvn clean install
```

### 5. Run Application

```bash
mvn spring-boot:run
```

Server will start on `http://localhost:8080`

## 📚 API Documentation

### Swagger UI

Once the application is running, access Swagger documentation:

- **URL**: http://localhost:8080/api/swagger-ui.html
- **OpenAPI JSON**: http://localhost:8080/api/v3/api-docs

## 🔐 Authentication

### Login

**Endpoint**: `POST /api/auth/login`

**Request**:
```json
{
  "email": "admin@valorlift.com",
  "password": "password"
}
```

**Response**:
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "...",
    "userId": 1,
    "email": "admin@valorlift.com",
    "role": "ADMIN"
  }
}
```

### Default Credentials

- **Admin**: admin@valorlift.com / password
- **Technician**: raj.patel@valorlift.com / password
- **Client**: client@corporation.com / password

## 🏗️ API Endpoints

### Authentication
- `POST /api/auth/login` - Login user
- `POST /api/auth/refresh` - Refresh token

### Clients
- `GET /api/clients` - Get all clients (paginated)
- `POST /api/clients` - Create new client (Admin only)
- `GET /api/clients/{id}` - Get client details
- `PUT /api/clients/{id}` - Update client
- `DELETE /api/clients/{id}` - Delete client
- `GET /api/clients/search?searchTerm=...` - Search clients
- `GET /api/clients/status/{status}` - Filter by status

### AMC Contracts
- `GET /api/amc-contracts` - Get all contracts
- `POST /api/amc-contracts` - Create new contract
- `GET /api/amc-contracts/{id}` - Get contract details
- `PUT /api/amc-contracts/{id}` - Update contract
- `DELETE /api/amc-contracts/{id}` - Delete contract
- `GET /api/amc-contracts/expiring/list` - Get expiring contracts
- `POST /api/amc-contracts/check-expiry` - Check and send alerts

### Breakdowns
- `GET /api/breakdowns` - Get all breakdowns
- `POST /api/breakdowns` - Create breakdown complaint
- `GET /api/breakdowns/{id}` - Get breakdown details
- `PUT /api/breakdowns/{id}/assign` - Assign technician
- `PUT /api/breakdowns/{id}/status` - Update status
- `PUT /api/breakdowns/{id}/resolution` - Add resolution notes
- `DELETE /api/breakdowns/{id}` - Delete breakdown
- `GET /api/breakdowns/technician/{technicianId}` - Technician breakdowns

### Dashboard
- `GET /api/dashboard/kpi` - Get KPI metrics

## 📊 Database Schema

Key tables:
- **users** - Authentication & user management
- **clients** - Client company details
- **technicians** - Technician profiles
- **amc_contracts** - Annual maintenance contracts
- **breakdowns** - Service complaints/breakdowns
- **installations** - New lift installations
- **notifications** - User notifications
- **email_queue** - Email queue for async sending

## 🧪 Testing

### Unit Tests

```bash
mvn test
```

### API Testing with Postman

Import `docs/Postman_Collection.json` into Postman for ready-to-use API requests.

## 🚢 Deployment

### Build Production JAR

```bash
mvn clean package -DskipTests
```

### Deploy to Cloud

#### Render (Recommended)

1. Push code to GitHub
2. Connect repository on Render
3. Set environment variables
4. Deploy

#### AWS EC2

```bash
# SSH into instance
ssh -i key.pem ubuntu@your-instance

# Install Java
sudo apt-get update
sudo apt-get install openjdk-17-jre-headless

# Upload JAR and run
java -jar valor-lift-api-1.0.0.jar
```

## 📝 Environment Variables

```env
SPRING_DATASOURCE_URL=jdbc:mysql://db-host:3306/valor_lift_db
SPRING_DATASOURCE_USERNAME=username
SPRING_DATASOURCE_PASSWORD=password
JWT_SECRET=your-secret-key-here
JWT_EXPIRATION=86400000
MAIL_HOST=smtp.gmail.com
MAIL_USERNAME=your-email@gmail.com
MAIL_PASSWORD=app-password
```

## 🐛 Troubleshooting

### Connection Refused
- Ensure MySQL is running: `mysql -u root -p`
- Check database URL in application.properties

### JWT Token Errors
- Verify JWT secret is 256+ characters
- Check token expiration settings
- Ensure Authorization header format: `Bearer <token>`

### CORS Issues
- Check SecurityConfig.java CORS configuration
- Add frontend URL to allowed origins

## 📞 Support

For issues or questions:
- Email: support@valorlift.com
- Documentation: See `docs/` folder

## 📄 License

Apache License 2.0
