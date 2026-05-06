# Valor Lift Services API Documentation

Complete REST API reference for Valor Lift Services Management System.

## Base URL

```
http://localhost:8080/api
```

In production, replace `localhost:8080` with your server URL.

## Authentication

All endpoints (except `/auth/login` and `/auth/health`) require authentication using JWT Bearer tokens.

### Header Format

```
Authorization: Bearer {JWT_TOKEN}
```

### Token Expiration

- **Access Token**: 12 hours
- **Refresh Token**: 7 days

## Response Format

All responses follow a standard format:

```json
{
  "success": true,
  "message": "Success message",
  "data": { /* actual data */ },
  "statusCode": 200
}
```

## Error Handling

Standard error responses:

```json
{
  "success": false,
  "message": "Error description",
  "statusCode": 400
}
```

### HTTP Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Request successful |
| 201 | Created - Resource created |
| 400 | Bad Request - Invalid input |
| 401 | Unauthorized - Invalid/expired token |
| 403 | Forbidden - Insufficient permissions |
| 404 | Not Found - Resource doesn't exist |
| 500 | Server Error - Internal server error |

---

## Authentication Endpoints

### Login

Create a new session and get JWT tokens.

```
POST /auth/login
Content-Type: application/json

{
  "email": "admin@valorlift.com",
  "password": "password"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "userId": 1,
    "email": "admin@valorlift.com",
    "firstName": "Admin",
    "lastName": "User",
    "role": "ADMIN"
  }
}
```

**Status Code:** 200 OK

---

### Refresh Token

Get a new access token using refresh token.

```
POST /auth/refresh?refreshToken={REFRESH_TOKEN}
```

**Query Parameters:**
- `refreshToken` (required): Your refresh token

**Response:**
```json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

---

### Health Check

Check if API is running.

```
GET /auth/health
```

**Response:**
```json
{
  "success": true,
  "message": "Health check passed"
}
```

---

## Client Endpoints

### List Clients

Get all clients with pagination.

```
GET /clients?page=0&size=20
Authorization: Bearer {TOKEN}
```

**Query Parameters:**
- `page` (optional, default: 0): Page number (0-indexed)
- `size` (optional, default: 20): Items per page

**Response:**
```json
{
  "success": true,
  "data": {
    "content": [
      {
        "id": 1,
        "companyName": "ABC Corporation",
        "contactPerson": "John Doe",
        "email": "john@abc.com",
        "phone": "9876543210",
        "city": "Mumbai",
        "state": "Maharashtra",
        "status": "ACTIVE",
        "monthlyServiceCharge": 5000,
        "createdAt": "2024-01-15T10:30:00",
        "updatedAt": "2024-01-15T10:30:00"
      }
    ],
    "totalPages": 5,
    "currentPage": 0,
    "totalElements": 95
  }
}
```

---

### Create Client

Create a new client.

```
POST /clients
Content-Type: application/json
Authorization: Bearer {TOKEN}

{
  "companyName": "XYZ Industries",
  "contactPerson": "Jane Smith",
  "email": "jane@xyz.com",
  "phone": "9876543211",
  "address": "456 Business Plaza",
  "city": "Bangalore",
  "state": "Karnataka",
  "postalCode": "560001",
  "gstNumber": "29ABCDE1234F2Z5",
  "monthlyServiceCharge": 7500,
  "status": "ACTIVE"
}
```

**Required Fields:**
- companyName
- contactPerson
- email
- phone
- address
- city
- state

**Response:** (HTTP 201 Created)
```json
{
  "success": true,
  "data": {
    "id": 2,
    "companyName": "XYZ Industries",
    ...
  }
}
```

---

### Get Client by ID

Get details of a specific client.

```
GET /clients/{id}
Authorization: Bearer {TOKEN}
```

**Path Parameters:**
- `id` (required): Client ID

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "companyName": "ABC Corporation",
    ...
  }
}
```

---

### Update Client

Update client information.

```
PUT /clients/{id}
Content-Type: application/json
Authorization: Bearer {TOKEN}

{
  "companyName": "ABC Corporation Ltd",
  "contactPerson": "John Doe",
  "email": "john.doe@abc.com",
  ...
}
```

**Path Parameters:**
- `id` (required): Client ID

**Response:**
```json
{
  "success": true,
  "data": { /* updated client object */ }
}
```

---

### Delete Client

Delete a client.

```
DELETE /clients/{id}
Authorization: Bearer {TOKEN}
```

**Path Parameters:**
- `id` (required): Client ID

**Response:**
```json
{
  "success": true,
  "message": "Client deleted successfully"
}
```

---

### Search Clients

Search clients by company name, email, or city.

```
GET /clients/search?searchTerm=ABC&page=0&size=20
Authorization: Bearer {TOKEN}
```

**Query Parameters:**
- `searchTerm` (optional): Search keyword
- `page` (optional, default: 0): Page number
- `size` (optional, default: 20): Items per page

**Response:** Same as List Clients

---

### Get Clients by Status

Filter clients by status.

```
GET /clients/status/{status}?page=0&size=20
Authorization: Bearer {TOKEN}
```

**Path Parameters:**
- `status` (required): ACTIVE, INACTIVE, or SUSPENDED

**Response:** Same as List Clients

---

## AMC Contract Endpoints

### List Contracts

Get all AMC contracts.

```
GET /amc-contracts?page=0&size=20
Authorization: Bearer {TOKEN}
```

**Query Parameters:**
- `page` (optional, default: 0): Page number
- `size` (optional, default: 20): Items per page

**Response:**
```json
{
  "success": true,
  "data": {
    "content": [
      {
        "id": 1,
        "contractNumber": "AMC-2024-001",
        "clientId": 1,
        "liftModel": "Schindler 3100",
        "capacityTonnes": 1000,
        "amcStartDate": "2024-01-01",
        "amcEndDate": "2025-02-01",
        "totalAmcMonths": 13,
        "monthlyCharge": 5000,
        "coverageType": "STANDARD",
        "status": "ACTIVE",
        "createdAt": "2024-01-01T00:00:00"
      }
    ],
    "totalPages": 2,
    "currentPage": 0,
    "totalElements": 25
  }
}
```

---

### Create Contract

Create a new AMC contract with auto-calculated 12+1 month end date.

```
POST /amc-contracts
Content-Type: application/json
Authorization: Bearer {TOKEN}

{
  "contractNumber": "AMC-2024-002",
  "clientId": 1,
  "liftModel": "Otis Destination",
  "capacityTonnes": 1500,
  "amcStartDate": "2024-02-01",
  "monthlyCharge": 6000,
  "coverageType": "PREMIUM",
  "additionalMonths": 1
}
```

**Auto-calculation:**
- `amcEndDate` = `amcStartDate` + 12 months + `additionalMonths`
- `totalAmcMonths` = 12 + `additionalMonths` (default: 1)

**Response:** (HTTP 201)
```json
{
  "success": true,
  "data": {
    "id": 2,
    "contractNumber": "AMC-2024-002",
    "amcEndDate": "2025-03-01",
    "totalAmcMonths": 13,
    ...
  }
}
```

---

### Get Expiring Contracts

Get contracts expiring within configured days.

```
GET /amc-contracts/expiring/list
Authorization: Bearer {TOKEN}
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 5,
      "contractNumber": "AMC-2024-005",
      "clientId": 3,
      "amcEndDate": "2024-02-28",
      "daysUntilExpiry": 7,
      ...
    }
  ]
}
```

---

### Check Expiry Alerts

Manually trigger expiry check and send notifications.

```
POST /amc-contracts/check-expiry
Authorization: Bearer {TOKEN}
```

**Response:**
```json
{
  "success": true,
  "message": "Expiry check completed. 3 alerts sent.",
  "data": {
    "alertsSent": 3,
    "contractsExpiring": [...]
  }
}
```

---

### Get Contracts by Status

Filter contracts by status.

```
GET /amc-contracts/status/{status}
Authorization: Bearer {TOKEN}
```

**Path Parameters:**
- `status`: ACTIVE, EXPIRED, RENEWAL_DUE, SUSPENDED

**Response:** Same as List Contracts

---

## Breakdown (Service Ticket) Endpoints

### List Breakdowns

Get all breakdown tickets.

```
GET /breakdowns?page=0&size=20
Authorization: Bearer {TOKEN}
```

**Query Parameters:**
- `page`, `size`: Pagination

**Response:**
```json
{
  "success": true,
  "data": {
    "content": [
      {
        "id": 1,
        "ticketNumber": "BKD-2024-001",
        "clientId": 1,
        "complaintDescription": "Lift not responding",
        "location": "Floor 15",
        "priority": "CRITICAL",
        "status": "IN_PROGRESS",
        "assignedTechnicianId": 2,
        "responseTimeMinutes": 45,
        "resolutionTimeMinutes": null,
        "isAmcCovered": true,
        "createdAt": "2024-02-20T14:30:00"
      }
    ],
    "totalPages": 3,
    "currentPage": 0,
    "totalElements": 50
  }
}
```

---

### Create Breakdown

Create a new breakdown/complaint ticket.

```
POST /breakdowns
Content-Type: application/json
Authorization: Bearer {TOKEN}

{
  "clientId": 1,
  "amcContractId": 1,
  "complaintDescription": "Lift door stuck",
  "location": "Main Lobby",
  "priority": "HIGH",
  "reportedBy": "Security Guard"
}
```

**Response:** (HTTP 201)
```json
{
  "success": true,
  "data": {
    "id": 2,
    "ticketNumber": "BKD-2024-002",
    "status": "PENDING",
    ...
  }
}
```

---

### Assign Technician

Assign a technician to a breakdown ticket.

```
PUT /breakdowns/{id}/assign?technicianId={technicianId}
Authorization: Bearer {TOKEN}
```

**Path Parameters:**
- `id` (required): Breakdown ID

**Query Parameters:**
- `technicianId` (required): Technician ID

**Side Effects:**
- Technician's workload is incremented
- Notification sent to technician
- Status changes to ASSIGNED

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "status": "ASSIGNED",
    "assignedTechnicianId": 2,
    "assignedDate": "2024-02-20T15:00:00"
  }
}
```

---

### Update Status

Update breakdown status.

```
PUT /breakdowns/{id}/status?status={status}
Authorization: Bearer {TOKEN}
```

**Path Parameters:**
- `id` (required): Breakdown ID

**Query Parameters:**
- `status` (required): PENDING, ASSIGNED, IN_PROGRESS, COMPLETED, CANCELLED

**Status Progression:**
- PENDING → ASSIGNED (after technician assigned)
- ASSIGNED → IN_PROGRESS (work started)
- IN_PROGRESS → COMPLETED (work done)
- Any → CANCELLED (if needed)

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "status": "IN_PROGRESS",
    "responseTimeMinutes": 45
  }
}
```

---

### Add Resolution Notes

Add resolution notes and spare parts used.

```
PUT /breakdowns/{id}/resolution?resolutionNotes={notes}&sparePartsUsed={parts}
Authorization: Bearer {TOKEN}
```

**Query Parameters:**
- `resolutionNotes` (required): Description of what was fixed
- `sparePartsUsed` (optional): Spare parts used

**Example:**
```
PUT /breakdowns/1/resolution?resolutionNotes=Repaired%20control%20panel&sparePartsUsed=PCB%20Board
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "resolutionNotes": "Repaired control panel",
    "sparePartsUsed": "PCB Board",
    "completionDate": "2024-02-20T16:30:00",
    "resolutionTimeMinutes": 60
  }
}
```

---

### Get Breakdown by ID

```
GET /breakdowns/{id}
Authorization: Bearer {TOKEN}
```

---

### Delete Breakdown

```
DELETE /breakdowns/{id}
Authorization: Bearer {TOKEN}
```

---

### Get Technician's Breakdowns

Get all breakdowns assigned to a technician.

```
GET /breakdowns/technician/{id}?page=0&size=20
Authorization: Bearer {TOKEN}
```

---

### Get Client's Breakdowns

Get all breakdowns for a client.

```
GET /breakdowns/client/{id}?page=0&size=20
Authorization: Bearer {TOKEN}
```

---

### Filter by Status

```
GET /breakdowns/status/{status}?page=0&size=20
Authorization: Bearer {TOKEN}
```

---

## Dashboard Endpoints

### Get KPI Metrics

Get all dashboard metrics.

```
GET /dashboard/kpi
Authorization: Bearer {TOKEN}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "totalClients": 25,
    "activeAmc": 18,
    "pendingBreakdowns": 5,
    "totalInstallations": 8,
    "completedInstallations": 6,
    "availableTechnicians": 4
  }
}
```

**Metrics:**
- `totalClients`: Total number of registered clients
- `activeAmc`: Number of active AMC contracts
- `pendingBreakdowns`: Breakdowns with status PENDING or ASSIGNED
- `totalInstallations`: Total number of installation projects
- `completedInstallations`: Installations with status COMPLETED
- `availableTechnicians`: Technicians with AVAILABLE status

---

## Installation Endpoints

### List Installations

```
GET /installations?page=0&size=20
Authorization: Bearer {TOKEN}
```

---

### Create Installation

```
POST /installations
Content-Type: application/json
Authorization: Bearer {TOKEN}

{
  "projectNumber": "INST-2024-001",
  "projectName": "New Tower B Lift",
  "clientId": 1,
  "liftModel": "Schindler 3100",
  "capacityTonnes": 1000,
  "location": "Tower B, 5th Floor",
  "plannedStartDate": "2024-03-01",
  "plannedCompletionDate": "2024-03-30",
  "contractorName": "ABC Contractors",
  "contractValue": 500000
}
```

---

### Update Installation Status

```
PUT /installations/{id}/status?status={status}
Authorization: Bearer {TOKEN}
```

---

### Get Installation Details

```
GET /installations/{id}
Authorization: Bearer {TOKEN}
```

---

## Technician Endpoints

### List Technicians

```
GET /technicians?page=0&size=20
Authorization: Bearer {TOKEN}
```

---

### Get Technician by ID

```
GET /technicians/{id}
Authorization: Bearer {TOKEN}
```

---

### Update Availability Status

```
PUT /technicians/{id}/availability?status={status}
Authorization: Bearer {TOKEN}
```

**Status Values:**
- AVAILABLE
- BUSY
- ON_LEAVE

---

## Rate Limiting

API has the following rate limits:

- **Authentication endpoints**: 5 requests per minute per IP
- **Regular endpoints**: 100 requests per minute per token
- **Search endpoints**: 50 requests per minute per token

---

## Testing

Import the provided Postman collection to test all endpoints.

**Import URL:** See `docs/Postman_Collection.json`

---

## Error Response Examples

### 400 Bad Request

```json
{
  "success": false,
  "message": "Invalid email format",
  "statusCode": 400
}
```

### 401 Unauthorized

```json
{
  "success": false,
  "message": "Invalid or expired token",
  "statusCode": 401
}
```

### 403 Forbidden

```json
{
  "success": false,
  "message": "Insufficient permissions",
  "statusCode": 403
}
```

### 404 Not Found

```json
{
  "success": false,
  "message": "Client not found",
  "statusCode": 404
}
```

### 500 Server Error

```json
{
  "success": false,
  "message": "Internal server error",
  "statusCode": 500
}
```

---

## Swagger UI

Interactive API documentation available at:

```
http://localhost:8080/api/swagger-ui.html
```

---

**Document Version**: 1.0  
**Last Updated**: 2026-04-29
