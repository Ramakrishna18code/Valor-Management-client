import React from 'react';
import { ShieldCheck, User, LogOut, Settings as SettingsIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { logout } from '../store/authSlice';
import { useAuth } from '../hooks/useAuth';

const SettingsPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, token, refreshToken } = useAuth();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-sm text-gray-600">Update your account preferences and session settings.</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="rounded-3xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <User size={20} className="text-primary" />
            <h2 className="text-lg font-semibold">Account</h2>
          </div>
          <div className="space-y-3 text-sm text-gray-700">
            <p><span className="font-semibold">Name:</span> {user?.firstName} {user?.lastName}</p>
            <p><span className="font-semibold">Email:</span> {user?.email}</p>
            <p><span className="font-semibold">Role:</span> {user?.role}</p>
          </div>
        </div>

        <div className="rounded-3xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <ShieldCheck size={20} className="text-primary" />
            <h2 className="text-lg font-semibold">Security</h2>
          </div>
          <div className="space-y-3 text-sm text-gray-700">
            <p>Keep your account safe by logging out of shared devices regularly.</p>
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700"
            >
              <LogOut size={16} />
              Logout
            </button>
          </div>
        </div>

        <div className="rounded-3xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <SettingsIcon size={20} className="text-primary" />
            <h2 className="text-lg font-semibold">Session</h2>
          </div>
          <div className="space-y-3 text-sm text-gray-700">
            <p><span className="font-semibold">Token:</span> {token ? 'Active' : 'None'}</p>
            <p><span className="font-semibold">Refresh Token:</span> {refreshToken ? 'Active' : 'None'}</p>
            <p className="text-gray-500">Tokens are kept in browser storage for your current session.</p>
          </div>
        </div>
      </div>

      <div className="rounded-3xl border border-gray-200 p-6 shadow-sm">
        <h2 className="text-xl font-semibold mb-4">Preferences</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-gray-200 p-4">
            <p className="font-medium">Notifications</p>
            <p className="text-sm text-gray-500">Alerts for AMC expiries, breakdown updates, and system notifications.</p>
          </div>
          <div className="rounded-2xl border border-gray-200 p-4">
            <p className="font-medium">Appearance</p>
            <p className="text-sm text-gray-500">Support for light mode and dark mode can be added later.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
