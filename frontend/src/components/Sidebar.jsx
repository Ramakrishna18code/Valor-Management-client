import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Wrench,
  Hammer,
  Package,
  BarChart3,
  Settings,
  X,
  BellRing,
  CreditCard,
  FileText,
  ClipboardList,
  HardHat,
  Gauge,
  ShieldCheck,
  Layers3,
  Boxes,
  CheckCircle2,
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

const menuSets = {
  ADMIN: [
    { title: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { title: 'Clients', icon: Users, path: '/clients' },
    { title: 'AMC Contracts', icon: Wrench, path: '/amc' },
    { title: 'Breakdown Complaints', icon: Hammer, path: '/breakdowns' },
    { title: 'Service Reports', icon: ClipboardList, path: '/feature/amc-service-reports' },
    { title: 'Technician Visits', icon: HardHat, path: '/feature/amc-technician-visits' },
    { title: 'Renewal Alerts', icon: BellRing, path: '/feature/amc-renewal-alerts' },
    { title: 'Payments', icon: CreditCard, path: '/feature/amc-payments' },
    { title: 'New Projects', icon: Package, path: '/installations' },
    { title: 'Site Progress', icon: Gauge, path: '/feature/installation-site-progress' },
    { title: 'Material Inventory', icon: Boxes, path: '/feature/installation-materials' },
    { title: 'Engineers', icon: ShieldCheck, path: '/feature/installation-engineers' },
    { title: 'Installation Reports', icon: FileText, path: '/feature/installation-reports' },
    { title: 'Billing', icon: CreditCard, path: '/feature/installation-billing' },
    { title: 'Reports', icon: BarChart3, path: '/reports' },
    { title: 'Settings', icon: Settings, path: '/settings' },
  ],
  AMC_MANAGER: [
    { title: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { title: 'Clients', icon: Users, path: '/clients' },
    { title: 'AMC Contracts', icon: Wrench, path: '/amc' },
    { title: 'Breakdown Complaints', icon: Hammer, path: '/breakdowns' },
    { title: 'Service Reports', icon: ClipboardList, path: '/feature/amc-service-reports' },
    { title: 'Technician Visits', icon: HardHat, path: '/feature/amc-technician-visits' },
    { title: 'Renewal Alerts', icon: BellRing, path: '/feature/amc-renewal-alerts' },
    { title: 'Payments', icon: CreditCard, path: '/feature/amc-payments' },
    { title: 'Reports', icon: BarChart3, path: '/feature/amc-reports' },
    { title: 'Settings', icon: Settings, path: '/settings' },
  ],
  CLIENT: [
    { title: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { title: 'AMC Contracts', icon: Wrench, path: '/amc' },
    { title: 'Breakdown Complaints', icon: Hammer, path: '/breakdowns' },
    { title: 'Reports', icon: BarChart3, path: '/feature/amc-reports' },
    { title: 'Settings', icon: Settings, path: '/settings' },
  ],
  INSTALLATION_MANAGER: [
    { title: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { title: 'New Projects', icon: Package, path: '/installations' },
    { title: 'Site Progress', icon: Gauge, path: '/feature/installation-site-progress' },
    { title: 'Material Inventory', icon: Boxes, path: '/feature/installation-materials' },
    { title: 'Engineers', icon: ShieldCheck, path: '/feature/installation-engineers' },
    { title: 'Client Documents', icon: FileText, path: '/feature/installation-documents' },
    { title: 'Installation Reports', icon: FileText, path: '/feature/installation-reports' },
    { title: 'Completion Certificates', icon: CheckCircle2, path: '/feature/installation-certificates' },
    { title: 'Billing', icon: CreditCard, path: '/feature/installation-billing' },
    { title: 'Settings', icon: Settings, path: '/settings' },
  ],
  SITE_ENGINEER: [
    { title: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { title: 'Assigned Installations', icon: Package, path: '/installations' },
    { title: 'Site Progress', icon: Gauge, path: '/feature/installation-site-progress' },
    { title: 'Material Inventory', icon: Boxes, path: '/feature/installation-materials' },
    { title: 'Client Documents', icon: FileText, path: '/feature/installation-documents' },
    { title: 'Settings', icon: Settings, path: '/settings' },
  ],
  TECHNICIAN: [
    { title: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { title: 'Breakdowns', icon: Hammer, path: '/breakdowns' },
    { title: 'Settings', icon: Settings, path: '/settings' },
  ],
  ACCOUNTANT: [
    { title: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { title: 'AMC Contracts', icon: Wrench, path: '/amc' },
    { title: 'Payments', icon: CreditCard, path: '/feature/amc-payments' },
    { title: 'Billing', icon: CreditCard, path: '/feature/installation-billing' },
    { title: 'Reports', icon: BarChart3, path: '/reports' },
    { title: 'Settings', icon: Settings, path: '/settings' },
  ],
};

const roleLabels = {
  ADMIN: 'Executive Access',
  AMC_MANAGER: 'AMC Workspace',
  CLIENT: 'Client Workspace',
  INSTALLATION_MANAGER: 'Installation Workspace',
  SITE_ENGINEER: 'Site Engineer Workspace',
  TECHNICIAN: 'Technician Workspace',
  ACCOUNTANT: 'Finance Workspace',
};

const Sidebar = ({ isOpen, closeSidebar }) => {
  const location = useLocation();
  const { user } = useAuth();
  const [expandedMenu, setExpandedMenu] = useState(null);

  const userRole = user?.role || 'ADMIN';
  const menuItems = menuSets[userRole] || menuSets.ADMIN;

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-30 bg-black bg-opacity-50 lg:hidden"
          onClick={closeSidebar}
        />
      )}

      <aside
        className={`fixed left-0 top-0 z-40 h-screen w-72 bg-primary text-white transition-transform duration-300 lg:static lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="border-b border-white/10 p-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold">Valor Lift</h2>
              <p className="text-xs uppercase tracking-[0.3em] text-white/60">{roleLabels[userRole] || roleLabels.ADMIN}</p>
            </div>
            <button onClick={closeSidebar} className="lg:hidden">
              <X size={24} />
            </button>
          </div>
        </div>

        <nav className="space-y-2 overflow-y-auto p-4">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={closeSidebar}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 transition-colors ${
                  active ? 'bg-secondary text-dark shadow-lg' : 'hover:bg-white/10'
                }`}
              >
                <Icon size={20} />
                <span className="font-medium">{item.title}</span>
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
