import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users,
  Wrench,
  Hammer,
  Package,
  TrendingUp,
  DollarSign,
  TrendingDown,
  Clock3,
  ArrowUpRight,
  ClipboardList,
  HardHat,
  BellRing,
  CheckCircle2,
  ArrowRight,
  Gauge,
  ShieldCheck,
} from 'lucide-react';
import { dashboardAPI } from '../api';
import { useToast } from '../hooks/useToast';
import { useAuth } from '../hooks/useAuth';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

const DashboardPage = () => {
  const [kpi, setKpi] = useState(null);
  const [loading, setLoading] = useState(true);
  const { error: showError } = useToast();
  const { user } = useAuth();
  const navigate = useNavigate();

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

  const KPICard = ({ icon: Icon, title, value, color, isCurrency = false, suffix = '' }) => (
    <div className="bg-white rounded-2xl shadow-md p-5 hover:shadow-lg transition-shadow border border-white/60">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-gray-500 text-sm font-medium mb-1">{title}</p>
          <p className="text-3xl font-bold text-gray-900">
            {isCurrency ? `₹${Number(value || 0).toLocaleString('en-IN', { maximumFractionDigits: 0 })}` : `${value || 0}${suffix}`}
          </p>
        </div>
        <div className={`p-3 rounded-2xl ${color}`}>
          <Icon size={22} className="text-white" />
        </div>
      </div>
    </div>
  );

  const mode = (() => {
    if (user?.role === 'INSTALLATION_MANAGER' || user?.role === 'SITE_ENGINEER' || user?.role === 'TECHNICIAN') {
      return 'installation';
    }
    if (user?.role === 'ADMIN') {
      return 'executive';
    }
    return 'amc';
  })();

  const profiles = {
    amc: {
      title: 'AMC Department Dashboard',
      subtitle: 'Service team, breakdown tracking, renewals, and AMC revenue.',
      accent: 'from-blue-600 to-teal-500',
      badge: 'AMC LOGIN',
      cards: [
        { icon: Users, title: 'Total AMC Clients', value: kpi?.totalClients || 0, color: 'bg-blue-600' },
        { icon: Wrench, title: 'Active Contracts', value: kpi?.activeAmc || 0, color: 'bg-teal-600' },
        { icon: BellRing, title: 'Expiry Alerts', value: kpi?.renewalDueAmc || 0, color: 'bg-amber-600' },
        { icon: ClipboardList, title: 'Breakdown Complaints', value: kpi?.pendingBreakdowns || 0, color: 'bg-orange-600' },
        { icon: HardHat, title: 'Technician Assignments', value: kpi?.availableTechnicians || 0, color: 'bg-sky-600' },
        { icon: DollarSign, title: 'AMC Revenue', value: kpi?.moneyGain || 0, color: 'bg-emerald-600', isCurrency: true },
      ],
      statusData: [
        { name: 'Active', value: kpi?.activeAmc || 0, color: '#0A2540' },
        { name: 'Renewal Due', value: kpi?.renewalDueAmc || 0, color: '#D97706' },
        { name: 'Breakdowns', value: kpi?.pendingBreakdowns || 0, color: '#EA580C' },
        { name: 'Techs', value: kpi?.availableTechnicians || 0, color: '#0891B2' },
      ],
      financialData: [
        { name: 'Revenue', value: kpi?.moneyGain || 0, color: '#059669' },
        { name: 'Profit', value: kpi?.profit || 0, color: '#0A2540' },
        { name: 'Loss', value: kpi?.loss || 0, color: '#DC2626' },
      ],
      quickActions: [
        { label: 'Clients', icon: Users, to: '/clients' },
        { label: 'AMC Contracts', icon: Wrench, to: '/amc' },
        { label: 'Breakdowns', icon: Hammer, to: '/breakdowns' },
        { label: 'Renewal Alerts', icon: BellRing, to: '/feature/amc-renewal-alerts' },
      ],
      summaryLabel: 'AMC health',
    },
    installation: {
      title: 'Installation Department Dashboard',
      subtitle: 'Project execution, site progress, engineers, and installation revenue.',
      accent: 'from-slate-900 to-orange-500',
      badge: 'INSTALLATION LOGIN',
      cards: [
        { icon: Package, title: 'Planned Installations', value: kpi?.plannedInstallations || 0, color: 'bg-violet-600' },
        { icon: Gauge, title: 'Ongoing Projects', value: kpi?.ongoingInstallations || 0, color: 'bg-indigo-600' },
        { icon: CheckCircle2, title: 'Completed Projects', value: kpi?.completedInstallations || 0, color: 'bg-emerald-600' },
        {
          icon: ArrowUpRight,
          title: 'Site Progress %',
          value: kpi?.totalInstallations ? Math.round((kpi.completedInstallations / kpi.totalInstallations) * 100) : 0,
          color: 'bg-orange-600',
          suffix: '%',
        },
        { icon: HardHat, title: 'Engineer Allocation', value: kpi?.availableTechnicians || 0, color: 'bg-slate-700' },
        { icon: DollarSign, title: 'Installation Revenue', value: kpi?.moneyGain || 0, color: 'bg-amber-500', isCurrency: true },
      ],
      statusData: [
        { name: 'Planned', value: kpi?.plannedInstallations || 0, color: '#7C3AED' },
        { name: 'Ongoing', value: kpi?.ongoingInstallations || 0, color: '#2563EB' },
        { name: 'Completed', value: kpi?.completedInstallations || 0, color: '#059669' },
        { name: 'Pending', value: Math.max((kpi?.totalInstallations || 0) - (kpi?.completedInstallations || 0), 0), color: '#F97316' },
      ],
      financialData: [
        { name: 'Revenue', value: kpi?.moneyGain || 0, color: '#D97706' },
        { name: 'Profit', value: kpi?.profit || 0, color: '#0F172A' },
        { name: 'Loss', value: kpi?.loss || 0, color: '#DC2626' },
      ],
      quickActions: [
        { label: 'New Projects', icon: Package, to: '/installations' },
        { label: 'Site Progress', icon: Gauge, to: '/feature/installation-site-progress' },
        { label: 'Engineers', icon: HardHat, to: '/feature/installation-engineers' },
        { label: 'Reports', icon: ClipboardList, to: '/feature/installation-reports' },
      ],
      summaryLabel: 'Project execution',
    },
    executive: {
      title: 'Executive Dashboard',
      subtitle: 'Company-wide visibility across AMC and installation operations.',
      accent: 'from-indigo-700 to-cyan-500',
      badge: 'ADMIN LOGIN',
      cards: [
        { icon: Users, title: 'Total Clients', value: kpi?.totalClients || 0, color: 'bg-blue-600' },
        { icon: Wrench, title: 'Active AMC', value: kpi?.activeAmc || 0, color: 'bg-teal-600' },
        { icon: Package, title: 'Installations', value: kpi?.totalInstallations || 0, color: 'bg-orange-600' },
        { icon: BellRing, title: 'Expiry Alerts', value: kpi?.renewalDueAmc || 0, color: 'bg-amber-600' },
        { icon: ClipboardList, title: 'Breakdowns', value: kpi?.pendingBreakdowns || 0, color: 'bg-sky-600' },
        { icon: DollarSign, title: 'Revenue', value: kpi?.moneyGain || 0, color: 'bg-emerald-600', isCurrency: true },
      ],
      statusData: [
        { name: 'AMC', value: kpi?.activeAmc || 0, color: '#0A2540' },
        { name: 'Install', value: kpi?.totalInstallations || 0, color: '#F97316' },
        { name: 'Breakdowns', value: kpi?.pendingBreakdowns || 0, color: '#EA580C' },
        { name: 'Technicians', value: kpi?.availableTechnicians || 0, color: '#0891B2' },
      ],
      financialData: [
        { name: 'Revenue', value: kpi?.moneyGain || 0, color: '#059669' },
        { name: 'Profit', value: kpi?.profit || 0, color: '#0A2540' },
        { name: 'Loss', value: kpi?.loss || 0, color: '#DC2626' },
      ],
      quickActions: [
        { label: 'AMC Hub', icon: Wrench, to: '/amc' },
        { label: 'Installation Hub', icon: Package, to: '/installations' },
        { label: 'Reports', icon: ClipboardList, to: '/reports' },
        { label: 'Settings', icon: ShieldCheck, to: '/settings' },
      ],
      summaryLabel: 'Operations overview',
    },
  };

  const profile = profiles[mode];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className={`rounded-3xl bg-gradient-to-br ${profile.accent} p-8 text-white shadow-xl`}>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-white/75">{profile.badge}</p>
            <h1 className="mt-2 text-3xl font-bold">{profile.title}</h1>
            <p className="mt-2 max-w-3xl text-white/85">{profile.subtitle}</p>
          </div>
          <button
            onClick={() => navigate(mode === 'installation' ? '/installations' : '/amc')}
            className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/25"
          >
            Open workspace
            <ArrowRight size={16} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {profile.cards.map((card) => (
          <KPICard
            key={card.title}
            icon={card.icon}
            title={card.title}
            value={card.value}
            color={card.color}
            isCurrency={card.isCurrency}
            suffix={card.suffix}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <div className="rounded-2xl bg-white p-6 shadow-md">
          <h2 className="mb-4 text-lg font-bold text-gray-900">{profile.summaryLabel}</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={profile.statusData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="value" name="Count" radius={[8, 8, 0, 0]}>
                {profile.statusData.map((entry, index) => (
                  <Cell key={`bar-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-md">
          <h2 className="mb-4 text-lg font-bold text-gray-900">Financial Overview</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={profile.financialData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}`}
                outerRadius={90}
                fill="#8884d8"
                dataKey="value"
              >
                {profile.financialData.map((entry, index) => (
                  <Cell key={`pie-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="rounded-2xl bg-white p-6 shadow-md">
        <h2 className="mb-4 text-lg font-bold text-gray-900">Quick Actions</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {profile.quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.label}
                onClick={() => navigate(action.to)}
                className="rounded-xl border-2 border-dashed border-gray-300 p-4 text-center transition hover:border-primary hover:bg-blue-50"
              >
                <Icon size={24} className="mx-auto mb-2 text-primary" />
                <p className="text-sm font-medium">{action.label}</p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
