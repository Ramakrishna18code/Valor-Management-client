import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { loginSuccess, loginFailure } from '../store/authSlice';
import { authAPI } from '../api';
import { useToast } from '../hooks/useToast';
import { Loader, ArrowRight, Wrench, HardHat, ShieldCheck } from 'lucide-react';

const LoginPage = () => {
  const [email, setEmail] = useState('admin@valorlift.com');
  const [password, setPassword] = useState('password');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { error: showError, success: showSuccess } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await authAPI.login(email, password);
      dispatch(loginSuccess(response.data));
      showSuccess('Login successful!');
      navigate('/dashboard');
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Login failed';
      dispatch(loginFailure(errorMsg));
      showError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const quickLogin = (targetEmail) => {
    setEmail(targetEmail);
    setPassword('password');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-teal-500 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-xl shadow-2xl p-8">
          <h1 className="text-3xl font-bold text-center text-primary mb-2">
            Valor Lift Services
          </h1>
          <p className="text-center text-gray-600 mb-8">Management System</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary text-white py-2 rounded-lg hover:bg-blue-700 font-medium flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading && <Loader size={20} className="animate-spin" />}
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>

          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-600 font-medium mb-2">Demo Credentials:</p>
            <div className="space-y-2 text-xs text-gray-700">
              <button
                type="button"
                onClick={() => quickLogin('amc.manager@valorlift.com')}
                className="w-full flex items-center justify-between rounded-md border border-blue-100 bg-white px-3 py-2 hover:bg-blue-50"
              >
                <span className="flex items-center gap-2"><Wrench size={14} /> AMC Manager</span>
                <ArrowRight size={14} />
              </button>
              <button
                type="button"
                onClick={() => quickLogin('installation.manager@valorlift.com')}
                className="w-full flex items-center justify-between rounded-md border border-orange-100 bg-white px-3 py-2 hover:bg-orange-50"
              >
                <span className="flex items-center gap-2"><HardHat size={14} /> Installation Manager</span>
                <ArrowRight size={14} />
              </button>
              <button
                type="button"
                onClick={() => quickLogin('admin@valorlift.com')}
                className="w-full flex items-center justify-between rounded-md border border-slate-100 bg-white px-3 py-2 hover:bg-slate-50"
              >
                <span className="flex items-center gap-2"><ShieldCheck size={14} /> Admin</span>
                <ArrowRight size={14} />
              </button>
              <p className="pt-1"><strong>Password:</strong> password</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
