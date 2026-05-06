# Valor Lift Services - Frontend UI

Modern, responsive React.js frontend for Valor Lift Services management system with Tailwind CSS styling.

## 🚀 Features

- **Modern UI Design**: Premium SaaS-style dashboard with smooth animations
- **Responsive Layout**: Mobile-first, fully responsive design
- **Authentication**: JWT-based login with protected routes
- **State Management**: Redux Toolkit for global state
- **Real-time Dashboard**: KPI cards and interactive charts
- **Data Tables**: Sortable, paginated tables with search
- **Modal Forms**: Elegant modal dialogs for CRUD operations
- **Toast Notifications**: Real-time feedback for user actions
- **Role-based Access**: Different UI for Admin, Technician, and Client roles

## 🛠️ Tech Stack

- **React 18** - UI library
- **React Router v6** - Routing
- **Redux Toolkit** - State management
- **Tailwind CSS** - Styling
- **Axios** - HTTP client
- **Recharts** - Data visualization
- **Lucide React** - Icons
- **Vite** - Build tool

## 📋 Prerequisites

- Node.js 18+
- npm 9+

## 🔧 Installation & Setup

### 1. Navigate to Frontend Directory

```bash
cd frontend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure API URL

Edit `.env.local`:

```env
VITE_API_URL=http://localhost:8080/api
```

### 4. Start Development Server

```bash
npm run dev
```

Server will start on `http://localhost:3000`

## 📁 Project Structure

```
src/
├── api/              # API endpoints and axios configuration
├── components/       # Reusable UI components
│   ├── Navbar.jsx   # Top navigation bar
│   ├── Sidebar.jsx  # Sidebar navigation
│   ├── DataTable.jsx # Paginated data table
│   ├── Modal.jsx    # Modal dialog
│   └── ProtectedRoute.jsx # Route protection
├── pages/            # Page components
│   ├── LoginPage.jsx
│   ├── DashboardPage.jsx
│   ├── ClientsPage.jsx
│   └── ...
├── store/            # Redux store and slices
│   ├── index.js
│   └── authSlice.js
├── hooks/            # Custom React hooks
│   ├── useAuth.js
│   └── useToast.js
├── utils/            # Utility functions
│   └── formatting.js
├── App.jsx          # Main app component
├── main.jsx         # Entry point
└── index.css        # Global styles
```

## 🔐 Authentication

### Login Flow

1. User enters credentials
2. Submit form to `/auth/login`
3. Receive JWT token and refresh token
4. Store tokens in localStorage
5. Redirect to dashboard
6. Include token in all API requests via Authorization header

### Demo Credentials

- **Admin**
  - Email: `admin@valorlift.com`
  - Password: `password`

- **Technician**
  - Email: `raj.patel@valorlift.com`
  - Password: `password`

- **Client**
  - Email: `client@corporation.com`
  - Password: `password`

## 🎨 Tailwind CSS Configuration

Custom theme configuration in `tailwind.config.js`:

```javascript
colors: {
  primary: '#0A2540',      // Deep Blue
  secondary: '#00BFA6',    // Teal
  accent: '#00BFA6',       // Cyan
}
```

## 📦 Available Scripts

### Development

```bash
npm run dev        # Start dev server
npm run build      # Build for production
npm run preview    # Preview production build
npm run lint       # Run ESLint
npm run lint:fix   # Fix linting issues
```

### Build for Production

```bash
npm run build
```

Output will be in `dist/` directory.

## 🌐 API Integration

All API calls use Axios with interceptors:

### Features
- Automatic token injection in Authorization header
- Error handling with auto-redirect on 401
- Request/response logging

### Example Usage

```javascript
import { clientAPI } from './api';

// Fetch clients
const response = await clientAPI.getAll(page, size);

// Create client
const response = await clientAPI.create(formData);

// Update client
const response = await clientAPI.update(id, formData);

// Delete client
const response = await clientAPI.delete(id);
```

## 🧩 Component Examples

### DataTable

```javascript
<DataTable
  columns={columns}
  data={data}
  loading={loading}
  totalPages={totalPages}
  currentPage={currentPage}
  onPageChange={setCurrentPage}
/>
```

### Modal

```javascript
<Modal
  isOpen={showModal}
  title="Create Client"
  onClose={() => setShowModal(false)}
  onSubmit={handleSubmit}
  submitText="Create"
>
  {/* Form fields */}
</Modal>
```

### Toast Notifications

```javascript
import { useToast } from './hooks/useToast';

const { success, error, loading } = useToast();

success('Client created!');
error('Failed to create client');
const dismiss = loading('Processing...');
```

## 🎯 Key Pages

### Dashboard
- KPI cards with metrics
- Service trend chart
- AMC vs Breakdown ratio pie chart
- Quick action buttons

### Clients Management
- Paginated client list with search
- Create/Edit/Delete clients
- Filter by status
- Responsive table

### AMC Contracts
- Contract listings and details
- Auto 12+1 month calculation
- Expiry alerts and status tracking
- Coverage type management

### Breakdowns
- Complaint ticket creation
- Technician assignment
- Status tracking (Pending → Completed)
- Resolution notes and spare parts tracking

## 🚀 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Connect repository on Vercel
3. Set environment variables
4. Deploy

### Netlify

```bash
npm run build
# Upload dist folder to Netlify
```

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "run", "preview"]
```

## 🧪 Testing

```bash
npm run lint
```

## 🐛 Troubleshooting

### CORS Errors
- Ensure backend CORS configuration includes frontend URL
- Check API base URL in configuration

### Token Expiry
- Implement token refresh logic in auth interceptor
- Auto-redirect to login on 401

### Build Issues
- Clear `node_modules` and `package-lock.json`
- Run `npm install` again
- Check Node.js version (18+)

## 📝 Component Library

Custom utility classes in `index.css`:

```html
<!-- Buttons -->
<button class="btn btn-primary">Primary</button>
<button class="btn btn-secondary">Secondary</button>

<!-- Badges -->
<span class="badge badge-success">Success</span>
<span class="badge badge-danger">Danger</span>

<!-- Cards -->
<div class="card">...</div>
<div class="card-lg">...</div>
```

## 📞 Support

- Documentation: See `../docs/` folder
- API Docs: http://localhost:8080/api/swagger-ui.html
- Issues: Create issue on GitHub

## 📄 License

Apache License 2.0
