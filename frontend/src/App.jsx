import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Provider } from 'react-redux';
import { Toaster } from 'react-hot-toast';
import store from './store';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import ClientsPage from './pages/ClientsPage';
import AmcContractsPage from './pages/AmcContractsPage';
import BreakdownsPage from './pages/BreakdownsPage';
import InstallationsPage from './pages/InstallationsPage';
import ReportsPage from './pages/ReportsPage';
import SettingsPage from './pages/SettingsPage';
import FeaturePage from './pages/FeaturePage';
import { useAuth } from './hooks/useAuth';
import { useState } from 'react';

const AppLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex">
      <Sidebar isOpen={sidebarOpen} closeSidebar={() => setSidebarOpen(false)} />
      <div className="flex-1 flex flex-col">
        <Navbar toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
        <main className="flex-1 p-6 bg-gray-50 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

function AppContent() {
  const { isAuthenticated } = useAuth();

  return (
    <Router>
      <Toaster position="top-right" />
      <Routes>
        <Route
          path="/login"
          element={isAuthenticated ? <Navigate to="/dashboard" /> : <LoginPage />}
        />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <AppLayout>
                <DashboardPage />
              </AppLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/clients"
          element={
            <ProtectedRoute requiredRole={['ADMIN', 'AMC_MANAGER']}>
              <AppLayout>
                <ClientsPage />
              </AppLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/amc"
          element={
            <ProtectedRoute requiredRole={['ADMIN', 'CLIENT']}>
              <AppLayout>
                <AmcContractsPage />
              </AppLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/breakdowns"
          element={
            <ProtectedRoute requiredRole={['ADMIN', 'AMC_MANAGER', 'TECHNICIAN']}>
              <AppLayout>
                <BreakdownsPage />
              </AppLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/installations"
          element={
            <ProtectedRoute requiredRole={['ADMIN', 'INSTALLATION_MANAGER', 'SITE_ENGINEER', 'TECHNICIAN']}>
              <AppLayout>
                <InstallationsPage />
              </AppLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/reports"
          element={
            <ProtectedRoute requiredRole={['ADMIN', 'AMC_MANAGER', 'INSTALLATION_MANAGER', 'ACCOUNTANT']}>
              <AppLayout>
                <ReportsPage />
              </AppLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/settings"
          element={
            <ProtectedRoute>
              <AppLayout>
                <SettingsPage />
              </AppLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/feature/:featureKey"
          element={
            <ProtectedRoute>
              <AppLayout>
                <FeaturePage />
              </AppLayout>
            </ProtectedRoute>
          }
        />
        <Route path="/" element={<Navigate to="/dashboard" />} />
      </Routes>
    </Router>
  );
}

function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}

export default App;
