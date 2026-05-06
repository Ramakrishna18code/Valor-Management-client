import React, { useEffect, useState } from 'react';
import { Download, BarChart3, PieChart } from 'lucide-react';
import { dashboardAPI } from '../api';
import { useToast } from '../hooks/useToast';
import { useAuth } from '../hooks/useAuth';
import { ResponsiveContainer, PieChart as RechartsPieChart, Pie, Cell } from 'recharts';

const COLORS = ['#6366F1', '#14B8A6', '#F97316', '#F43F5E', '#10B981'];

const ReportsPage = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const { error: showError } = useToast();

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const response = await dashboardAPI.getKPI();
      setDashboardData(response.data.data);
    } catch (err) {
      showError('Failed to load reports');
    } finally {
      setLoading(false);
    }
  };

  if (loading || !dashboardData) {
    return <div className="text-center py-10">Loading reports...</div>;
  }

  const summaryCards = [
    { title: 'Total Clients', value: dashboardData.totalClients, description: 'All registered customers' },
    { title: 'Active AMC Contracts', value: dashboardData.activeAmc, description: 'Live maintenance agreements' },
    { title: 'Pending Breakdowns', value: dashboardData.pendingBreakdowns, description: 'Open service tickets' },
    { title: 'Total Installations', value: dashboardData.totalInstallations, description: 'Projects in the system' },
    { title: 'Completed Installations', value: dashboardData.completedInstallations, description: 'Finished installation projects' },
    { title: 'Available Technicians', value: dashboardData.availableTechnicians, description: 'Technicians ready for assignment' },
  ];

  const roleTitle = user?.role === 'INSTALLATION_MANAGER' || user?.role === 'SITE_ENGINEER'
    ? 'Installation Reports'
    : user?.role === 'AMC_MANAGER'
      ? 'AMC Reports'
      : 'Executive Reports';

  const roleSubtitle = user?.role === 'INSTALLATION_MANAGER' || user?.role === 'SITE_ENGINEER'
    ? 'Project milestones, billing, and completion visibility.'
    : user?.role === 'AMC_MANAGER'
      ? 'Renewals, complaints, service visits, and AMC revenue.'
      : 'Review operational metrics and export performance overviews.';

  const chartData = [
    { name: 'Pending Breakdowns', value: dashboardData.pendingBreakdowns },
    { name: 'Active AMCs', value: dashboardData.activeAmc },
    { name: 'Completed Installs', value: dashboardData.completedInstallations },
  ];

  return (
    <div className="space-y-8">
      <div className={`rounded-3xl p-8 text-white shadow-xl ${user?.role === 'INSTALLATION_MANAGER' || user?.role === 'SITE_ENGINEER' ? 'bg-gradient-to-br from-slate-900 to-orange-500' : user?.role === 'AMC_MANAGER' ? 'bg-gradient-to-br from-blue-600 to-teal-500' : 'bg-gradient-to-br from-indigo-700 to-cyan-500'}`}>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-white/70">Reporting Center</p>
            <h1 className="mt-2 text-3xl font-bold">{roleTitle}</h1>
            <p className="mt-2 max-w-2xl text-white/85">{roleSubtitle}</p>
          </div>
          <button className="inline-flex items-center gap-2 rounded-full bg-white/15 px-5 py-3 font-medium text-white hover:bg-white/25">
            <Download size={16} />
            Export PDF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {summaryCards.map((card) => (
          <div key={card.title} className="rounded-3xl border border-gray-200 p-6 shadow-sm">
            <h2 className="text-xl font-semibold">{card.title}</h2>
            <p className="text-4xl font-bold mt-4">{card.value ?? 0}</p>
            <p className="text-sm text-gray-500 mt-2">{card.description}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="rounded-3xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Service Distribution</h2>
            <BarChart3 size={20} />
          </div>
          <ResponsiveContainer width="100%" height={320}>
            <RechartsPieChart>
              <Pie data={chartData} dataKey="value" nameKey="name" outerRadius={110} fill="#6366F1" label>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
            </RechartsPieChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-3xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Workforce Snapshot</h2>
            <PieChart size={20} />
          </div>
          <div className="mt-8 text-center">
            <p className="text-5xl font-bold">{dashboardData.availableTechnicians ?? 0}</p>
            <p className="text-sm text-gray-500 mt-2">Available technicians</p>
          </div>
        </div>
      </div>

      {/* Google Sheets Data Section */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Data Spreadsheet</h2>
            <p className="text-gray-600">View detailed data from Google Sheets</p>
          </div>
          <BarChart3 className="h-8 w-8 text-primary" />
        </div>
        <div className="w-full h-96 border rounded-lg overflow-hidden">
          <iframe
            src="https://docs.google.com/spreadsheets/d/e/2PACX-1vQXt_olCCmYgEh5wuJUoNsB1E2dFEmXCrigj6aG1bJkxZDM1h6zXP4bcjhXVbDQyi6HdJYysaCtm8Rh/pubhtml?widget=true&amp;headers=false"
            className="w-full h-full border-0"
            title="Data Spreadsheet"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default ReportsPage;
