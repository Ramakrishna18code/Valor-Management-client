import React, { useEffect, useState } from 'react';
import { Users, Wrench, Hammer, Package, TrendingUp, DollarSign, TrendingDown } from 'lucide-react';
import { dashboardAPI } from '../api';
import { useToast } from '../hooks/useToast';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const DashboardPage = () => {
  const [kpi, setKpi] = useState(null);
  const [loading, setLoading] = useState(true);
  const { error: showError } = useToast();

  useEffect(() => {
    fetchKPI();
  }, []);

  const fetchKPI = async () => {
    try {
      const response = await dashboardAPI.getKPI();
      setKpi(response.data.data);
    } catch (err) {
      showError('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const KPICard = ({ icon: Icon, title, value, color, isCurrency = false }) => (
    <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 text-sm font-medium mb-1">{title}</p>
          <p className="text-3xl font-bold text-gray-900">
            {isCurrency ? `₹${value?.toLocaleString('en-IN', { maximumFractionDigits: 0 }) || 0}` : value || 0}
          </p>
        </div>
        <div className={`p-3 rounded-full ${color}`}>
          <Icon size={24} className="text-white" />
        </div>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  const chartData = [
    { month: 'Jan', services: 40, installs: 24 },
    { month: 'Feb', services: 35, installs: 21 },
    { month: 'Mar', services: 45, installs: 28 },
    { month: 'Apr', services: 50, installs: 35 },
  ];

  const pieData = [
    { name: 'AMC', value: kpi?.activeAmc || 0, color: '#0A2540' },
    { name: 'Breakdowns', value: kpi?.pendingBreakdowns || 0, color: '#00BFA6' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Welcome back! Here's what's happening today.</p>
      </div>

      {/* KPI Cards - Operations */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard
          icon={Users}
          title="Total Clients"
          value={kpi?.totalClients || 0}
          color="bg-blue-600"
        />
        <KPICard
          icon={Wrench}
          title="Active AMC"
          value={kpi?.activeAmc || 0}
          color="bg-teal-600"
        />
        <KPICard
          icon={Hammer}
          title="Pending Breakdowns"
          value={kpi?.pendingBreakdowns || 0}
          color="bg-orange-600"
        />
        <KPICard
          icon={Package}
          title="Total Installations"
          value={kpi?.totalInstallations || 0}
          color="bg-purple-600"
        />
      </div>

      {/* KPI Cards - Financial Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <KPICard
          icon={DollarSign}
          title="Money Gain"
          value={kpi?.moneyGain || 0}
          color="bg-green-600"
          isCurrency={true}
        />
        <KPICard
          icon={TrendingUp}
          title="Profit"
          value={kpi?.profit || 0}
          color="bg-emerald-600"
          isCurrency={true}
        />
        <KPICard
          icon={TrendingDown}
          title="Loss"
          value={kpi?.loss || 0}
          color="bg-red-600"
          isCurrency={true}
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Line Chart */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-lg font-bold mb-4">Service Trends</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="services" stroke="#0A2540" />
              <Line type="monotone" dataKey="installs" stroke="#00BFA6" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-lg font-bold mb-4">AMC vs Breakdowns</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-lg font-bold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary hover:bg-blue-50 text-center">
            <Package size={24} className="mx-auto mb-2 text-primary" />
            <p className="font-medium text-sm">New Client</p>
          </button>
          <button className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary hover:bg-blue-50 text-center">
            <Wrench size={24} className="mx-auto mb-2 text-primary" />
            <p className="font-medium text-sm">New AMC</p>
          </button>
          <button className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary hover:bg-blue-50 text-center">
            <Hammer size={24} className="mx-auto mb-2 text-primary" />
            <p className="font-medium text-sm">Report Breakdown</p>
          </button>
          <button className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary hover:bg-blue-50 text-center">
            <TrendingUp size={24} className="mx-auto mb-2 text-primary" />
            <p className="font-medium text-sm">View Reports</p>
          </button>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
