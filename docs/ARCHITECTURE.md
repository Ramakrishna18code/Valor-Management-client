# System Architecture

## Overview

The Valor Lift Services Management System follows a three-tier architecture with a modern full-stack approach.

```
┌─────────────────────────────────────────────────────────────────┐
│                    CLIENT LAYER (Browser)                       │
│  React 18 + Redux + Tailwind CSS                               │
│  http://localhost:3000                                         │
└────────────────────────┬────────────────────────────────────────┘
                         │ REST API (JSON)
                         │ HTTPS/HTTP
                         ↓
┌─────────────────────────────────────────────────────────────────┐
│                    API GATEWAY (CORS)                           │
│  Spring Security + JWT Authentication                          │
│  http://localhost:8080                                         │
└────────────────────────┬────────────────────────────────────────┘
                         │ Depends on
                         ↓
┌──────────────────────────────────────────────────────────────────┐
│                 APPLICATION LAYER (Spring Boot)                 │
│  Controllers → Services → Repositories → Database              │
│  Business Logic, Validation, Authorization                     │
└────────────────────────┬───────────────────────────────────────┘
                         │ JDBC/JPA
                         ↓
┌──────────────────────────────────────────────────────────────────┐
│                    DATA LAYER (MySQL)                           │
│  Users, Clients, Technicians, AMC Contracts, Breakdowns, etc. │
│  Relational Database with Indexes and Constraints             │
└──────────────────────────────────────────────────────────────────┘
```

## Component Architecture

### Frontend Architecture

```
┌─────────────────────────────────────────┐
│         React Application (App.jsx)     │
│         Router + Redux Provider         │
└─────────────────────────────────────────┘
              │
    ┌─────────┴─────────┐
    │                   │
    ↓                   ↓
┌─────────────┐  ┌──────────────┐
│ Pages       │  │ Layouts      │
├─────────────┤  ├──────────────┤
│ LoginPage   │  │ AppLayout    │
│ Dashboard   │  │ ProtectedRoute
│ Clients     │  └──────────────┘
│ AMC         │
│ Breakdowns  │
│ Install     │
└─────────────┘
    │
    ↓
┌─────────────────────────────────────────┐
│         Reusable Components             │
├─────────────────────────────────────────┤
│ Navbar, Sidebar, DataTable              │
│ Modal, Button, Badge, Card              │
└─────────────────────────────────────────┘
    │
    ├─→ Redux Store (Auth State)
    ├─→ Custom Hooks (useAuth, useToast)
    ├─→ API Client (Axios)
    └─→ Utilities (Formatting, Constants)
```

### Backend Architecture

```
┌────────────────────────────────────┐
│    HTTP Request from Frontend      │
│    (POST/GET/PUT/DELETE)           │
└────────────────┬───────────────────┘
                 │
                 ↓
┌────────────────────────────────────┐
│  JwtAuthenticationFilter            │
│  - Extract token from header       │
│  - Validate token                  │
│  - Set SecurityContext             │
└────────────────┬───────────────────┘
                 │
                 ↓
┌────────────────────────────────────┐
│  Spring Security Filter Chain      │
│  - Authorization checks            │
│  - Role-based access control      │
│  - CORS validation                 │
└────────────────┬───────────────────┘
                 │
                 ↓
┌────────────────────────────────────┐
│  Controller Layer                  │
│  - Request validation              │
│  - Route handling                  │
│  - Response formatting             │
└────────────────┬───────────────────┘
                 │
                 ↓
┌────────────────────────────────────┐
│  Service Layer                     │
│  - Business logic                  │
│  - Data processing                 │
│  - Business rules validation       │
│  - Notification generation         │
└────────────────┬───────────────────┘
                 │
                 ↓
┌────────────────────────────────────┐
│  Repository Layer                  │
│  - JPA queries                     │
│  - Database operations             │
│  - ORM mapping                     │
└────────────────┬───────────────────┘
                 │
                 ↓
┌────────────────────────────────────┐
│  Database (MySQL)                  │
│  - Data persistence                │
│  - Transactions                    │
│  - Indexes and constraints         │
└────────────────────────────────────┘
```

## Data Flow Diagrams

### Login Flow

```
User                Browser              Backend              Database
  │                   │                    │                    │
  ├─ Enter Credentials ─→                  │                    │
  │                   │                    │                    │
  │                   ├─ POST /auth/login ─→                    │
  │                   │                    │                    │
  │                   │                    ├─ Query User ───────→
  │                   │                    │                    │
  │                   │                    │←─ User Data ─────  │
  │                   │                    │                    │
  │                   │                    ├─ Validate Password
  │                   │                    │                    │
  │                   │←─ JWT Token ───────│                    │
  │                   │                    │                    │
  │ Store Token       │                    │                    │
  │ Redirect to       │                    │                    │
  │ Dashboard         │                    │                    │
```

### Breakdown Ticket Assignment Flow

```
Technician          Dashboard           Backend Service        Database
    │                  │                      │                  │
    │ Report Issue  →  │                      │                  │
    │                  ├─ POST /breakdown ───→│                  │
    │                  │                      ├─ Create Ticket ──→
    │                  │                      │                  │
    │                  │                      ├─ Assign TechID──→
    │                  │                      │                  │
    │                  │                      ├─ Increment Workload
    │                  │                      │                  │
    │                  │←─ Notification ──────┤                  │
    │ Receive Alert    │                      │                  │
    │ Accept Job       │                      │                  │
    │                  │                      │                  │
    │                  ├─ PUT /status ───────→│                  │
    │                  │                      ├─ Update Status ──→
    │                  │                      │                  │
    │ Complete Job     │                      │                  │
    │ Add Notes        │                      │                  │
    │                  ├─ PUT /resolution ───→│                  │
    │                  │                      ├─ Save Notes ─────→
    │                  │                      │                  │
```

### AMC Expiry Alert Flow

```
Scheduled Job      Notification Service    Email Service     Users
    │                      │                     │              │
    ├─ Check Expiry ──────→│                     │              │
    │                      │                     │              │
    │                      ├─ Get Expiring ─────→ (DB)
    │                      │                     │              │
    │                      ├─ Create Notification
    │                      │                     │              │
    │                      ├─ Generate Email ──→│              │
    │                      │                     │              │
    │                      │                     ├─ Send Email ─→
    │                      │                     │              │
    │                      │                     │         ✉️ Read
    │                      │                     │              │
```

## Technology Stack Layers

### Frontend Technology Stack

```
┌─────────────────────────────────────────┐
│  UI Layer                               │
│  - React Components                     │
│  - Tailwind CSS Styling                 │
│  - Lucide Icons                         │
│  - Recharts Visualizations              │
└─────────────────────────────────────────┘
           ↓
┌─────────────────────────────────────────┐
│  State Management Layer                 │
│  - Redux Toolkit                        │
│  - Redux Slices                         │
│  - Redux Selectors                      │
│  - Redux Thunks (async)                 │
└─────────────────────────────────────────┘
           ↓
┌─────────────────────────────────────────┐
│  Routing & Navigation                   │
│  - React Router v6                      │
│  - Protected Routes                     │
│  - Dynamic Navigation                   │
└─────────────────────────────────────────┘
           ↓
┌─────────────────────────────────────────┐
│  HTTP Client Layer                      │
│  - Axios                                │
│  - Request Interceptors                 │
│  - Response Interceptors                │
│  - Error Handling                       │
└─────────────────────────────────────────┘
           ↓
┌─────────────────────────────────────────┐
│  Backend REST API                       │
│  - JSON Requests/Responses              │
│  - HTTP Status Codes                    │
│  - Bearer Token Authentication          │
└─────────────────────────────────────────┘
```

### Backend Technology Stack

```
┌─────────────────────────────────────────┐
│  Controller Layer                       │
│  - REST Endpoints                       │
│  - Request Validation                   │
│  - Response Formatting                  │
│  - @RestController                      │
└─────────────────────────────────────────┘
           ↓
┌─────────────────────────────────────────┐
│  Service Layer                          │
│  - Business Logic                       │
│  - Data Processing                      │
│  - Validation Rules                     │
│  - Service Classes                      │
└─────────────────────────────────────────┘
           ↓
┌─────────────────────────────────────────┐
│  Repository Layer                       │
│  - Spring Data JPA                      │
│  - Custom Queries                       │
│  - Database Queries                     │
└─────────────────────────────────────────┘
           ↓
┌─────────────────────────────────────────┐
│  Data Persistence Layer                 │
│  - Hibernate ORM                        │
│  - Entity Mapping                       │
│  - Transaction Management               │
└─────────────────────────────────────────┘
           ↓
┌─────────────────────────────────────────┐
│  Database Layer                         │
│  - MySQL Database                       │
│  - Tables & Indexes                     │
│  - Relationships & Constraints          │
│  - SQL Queries                          │
└─────────────────────────────────────────┘
```

### Security Architecture

```
┌────────────────────────────────────────────┐
│  Client Request                            │
└─────────────────┬──────────────────────────┘
                  │
                  ↓
┌────────────────────────────────────────────┐
│  CORS Filter                               │
│  - Check Origin                            │
│  - Validate Credentials                    │
└─────────────────┬──────────────────────────┘
                  │
                  ↓
┌────────────────────────────────────────────┐
│  JWT Authentication Filter                 │
│  - Extract Bearer Token                    │
│  - Validate Signature (HS256)              │
│  - Check Expiration                        │
│  - Extract Claims (User, Role)             │
└─────────────────┬──────────────────────────┘
                  │
                  ↓
┌────────────────────────────────────────────┐
│  Spring Security Filter Chain              │
│  - Authorization                           │
│  - Role-Based Access Control               │
│  - Endpoint Protection                     │
└─────────────────┬──────────────────────────┘
                  │
                  ↓
┌────────────────────────────────────────────┐
│  Authenticated Request Processed           │
│  - Controller → Service → Repository       │
└─────────────────┬──────────────────────────┘
                  │
                  ↓
┌────────────────────────────────────────────┐
│  Response to Client                        │
│  - HTTP 200/400/401/403/500               │
│  - JSON Response Body                      │
└────────────────────────────────────────────┘
```

## Database Schema Diagram

```
Users
├─ id (PK)
├─ email (UNIQUE)
├─ password
├─ role (ADMIN/TECHNICIAN/CLIENT)
└─ timestamps
    │
    ├── Clients (1:N)
    │   ├─ id (PK)
    │   ├─ user_id (FK)
    │   ├─ companyName
    │   ├─ email
    │   ├─ phone
    │   ├─ address
    │   └─ status
    │       │
    │       └── AMC Contracts (1:N)
    │           ├─ id (PK)
    │           ├─ client_id (FK)
    │           ├─ amcStartDate
    │           ├─ amcEndDate
    │           ├─ totalAmcMonths (12+1)
    │           ├─ monthlyCharge
    │           └─ status
    │               │
    │               └── Breakdowns (1:N)
    │                   ├─ id (PK)
    │                   ├─ amc_contract_id (FK)
    │                   ├─ complaintDescription
    │                   ├─ priority
    │                   ├─ status
    │                   └─ isAmcCovered
    │
    ├── Technicians (1:N)
    │   ├─ id (PK)
    │   ├─ user_id (FK UNIQUE)
    │   ├─ employeeId (UNIQUE)
    │   ├─ specialization
    │   ├─ availabilityStatus
    │   ├─ currentWorkload
    │   ├─ maxDailyAssignments
    │   └─ skillTags
    │       │
    │       └── Breakdowns (1:N)
    │           └─ assigned_technician_id (FK)
    │
    └── Notifications (1:N)
        ├─ id (PK)
        ├─ user_id (FK)
        ├─ notificationType
        ├─ isRead
        └─ timestamps

Installations (independent)
├─ id (PK)
├─ client_id (FK)
├─ assigned_technician_id (FK)
├─ projectNumber (UNIQUE)
├─ projectName
├─ status
├─ progressPercentage
└─ timestamps
```

## Request/Response Flow

### Example API Call Flow

```
1. Frontend Component
   ├─ User clicks "Create Client"
   └─ Opens modal form

2. Form Submission
   ├─ Collect form data
   ├─ Call clientAPI.create(formData)
   └─ Axios request prepared

3. Axios Request
   ├─ Add Authorization header with JWT token
   ├─ POST /api/clients
   ├─ JSON body with client data
   └─ Send to backend

4. Backend Processing
   ├─ JwtAuthenticationFilter validates token
   ├─ Spring Security checks authorization
   ├─ ClientController receives request
   ├─ Validates input (annotations)
   ├─ ClientService.createClient()
   ├─ ClientRepository.save()
   ├─ Database insert
   └─ Return ApiResponse<Client>

5. Frontend Response Handling
   ├─ Axios response interceptor
   ├─ Check status code
   ├─ Show success toast
   ├─ Refresh client list
   └─ Close modal

6. User sees updates
   ├─ New client appears in table
   ├─ Table re-fetches data
   └─ Pagination updated
```

## Deployment Architecture

### Development Environment
```
┌──────────────────────────────────┐
│  Developer Machine               │
├──────────────────────────────────┤
│ Frontend (npm run dev)           │
│ http://localhost:3000            │
│                                  │
│ Backend (mvn spring-boot:run)   │
│ http://localhost:8080            │
│                                  │
│ MySQL (local or Docker)          │
│ localhost:3306                   │
└──────────────────────────────────┘
```

### Production Environment
```
┌─────────────────────────────────────────────────┐
│  CDN (CloudFront / CloudFlare)                  │
│  Static assets caching                          │
└────────────────┬────────────────────────────────┘
                 │
    ┌────────────┴──────────┐
    │                       │
    ↓                       ↓
┌──────────────┐    ┌──────────────────┐
│ Frontend     │    │ API Gateway      │
│ (Vercel/S3) │    │ (ALB/Nginx)      │
│ https://ui  │    │ https://api      │
└──────────────┘    └────────┬─────────┘
                             │
                    ┌────────┴────────┐
                    │                 │
                    ↓                 ↓
            ┌─────────────┐  ┌─────────────┐
            │ Backend 1   │  │ Backend 2   │
            │ (ECS/EC2)   │  │ (ECS/EC2)   │
            │ Auto-scale  │  │ Auto-scale  │
            └──────┬──────┘  └──────┬──────┘
                   │                │
                   └────────┬───────┘
                            │
                    ┌───────┴────────┐
                    │                │
                    ↓                ↓
            ┌──────────────┐  ┌──────────────┐
            │   Primary    │  │   Replica    │
            │   RDS        │  │   RDS        │
            │   (Master)   │  │   (Backup)   │
            └──────────────┘  └──────────────┘
```

## Performance Considerations

### Database Optimization
- Connection pooling (HikariCP: 10 connections)
- Indexes on frequently queried fields
- Composite indexes for multi-column queries
- Query optimization with JPA
- Pagination for large result sets (default 20 rows)

### API Optimization
- Request/Response compression
- Caching headers (Cache-Control)
- Async processing for heavy operations
- Rate limiting for public endpoints
- Batch operations support

### Frontend Optimization
- Code splitting with Vite
- Lazy loading of routes
- Image optimization
- Local storage for auth tokens
- Redux state memoization
- Component re-render optimization

## Scaling Strategy

### Horizontal Scaling (Scale Out)
```
Load Balancer
├── Backend Instance 1
├── Backend Instance 2
├── Backend Instance 3
└── Backend Instance N
     └─ All connect to shared RDS
```

### Vertical Scaling (Scale Up)
- Increase EC2 instance size
- Upgrade RDS instance class
- Increase memory/CPU allocations

### Database Scaling
- RDS read replicas for read-heavy workloads
- Query optimization and indexing
- Connection pooling
- Caching layer (Redis) for frequently accessed data

## Monitoring & Logging

```
Application
    │
    ├─→ CloudWatch Logs (AWS)
    │   └─ Application logs
    │
    ├─→ CloudWatch Metrics
    │   ├─ CPU usage
    │   ├─ Memory usage
    │   ├─ Request count
    │   └─ Error rate
    │
    └─→ Application Insights (optional)
        ├─ Performance monitoring
        ├─ Exception tracking
        └─ Dependency analysis
```

---

**Document Version**: 1.0  
**Last Updated**: 2026-04-29
