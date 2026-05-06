import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Wrench,
  Hammer,
  Package,
  BarChart3,
  Settings,
  ChevronDown,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';

const Sidebar = ({ isOpen, closeSidebar }) => {
  const location = useLocation();
  const { isAdmin, isTechnician } = useAuth();
  const [expandedMenu, setExpandedMenu] = useState(null);

  const menuItems = [
    {
      title: 'Dashboard',
      icon: LayoutDashboard,
      path: '/dashboard',
      roles: ['ADMIN', 'TECHNICIAN'],
    },
    {
      title: 'Clients',
      icon: Users,
      path: '/clients',
      roles: ['ADMIN'],
    },
    {
      title: 'AMC Contracts',
      icon: Wrench,
      path: '/amc',
      roles: ['ADMIN'],
    },
    {
      title: 'Breakdowns',
      icon: Hammer,
      path: '/breakdowns',
      roles: ['ADMIN', 'TECHNICIAN'],
    },
    {
      title: 'Installations',
      icon: Package,
      path: '/installations',
      roles: ['ADMIN'],
    },
    {
      title: 'Reports',
      icon: BarChart3,
      path: '/reports',
      roles: ['ADMIN'],
    },
    {
      title: 'Settings',
      icon: Settings,
      path: '/settings',
      roles: ['ADMIN', 'TECHNICIAN', 'CLIENT'],
    },
  ];

  const isActive = (path) => location.pathname === path;

  const userRole = isAdmin ? 'ADMIN' : isTechnician ? 'TECHNICIAN' : 'CLIENT';
  const visibleItems = menuItems.filter((item) => item.roles.includes(userRole));

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 lg:hidden z-30"
          onClick={closeSidebar}
        />
      )}

      <aside
        className={`fixed lg:static top-0 left-0 h-screen w-64 bg-primary text-white transition-transform duration-300 z-40 ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="p-6 border-b border-blue-700">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">Valor Lift</h2>
            <button onClick={closeSidebar} className="lg:hidden">
              <X size={24} />
            </button>
          </div>
        </div>

        <nav className="p-6 space-y-2">
          {visibleItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={closeSidebar}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive(item.path)
                    ? 'bg-secondary text-dark'
                    : 'hover:bg-blue-700'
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
