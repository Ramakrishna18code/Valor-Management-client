import React from 'react';
import { useParams } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { AlertTriangle, BarChart3, ClipboardList, FileText, ShieldCheck, Wrench } from 'lucide-react';

const featureMap = {
  'amc-service-reports': {
    title: 'AMC Service Reports',
    description: 'Track service visits, maintenance summaries, and AMC performance trends.',
    icon: ClipboardList,
  },
  'amc-technician-visits': {
    title: 'Technician Visits',
    description: 'Monitor technician assignments, visit history, and field progress.',
    icon: Wrench,
  },
  'amc-renewal-alerts': {
    title: 'Renewal Alerts',
    description: 'Monitor contracts approaching expiry and renewal follow-ups.',
    icon: AlertTriangle,
  },
  'amc-payments': {
    title: 'AMC Payments',
    description: 'Review pending invoices, payment status, and collection follow-up.',
    icon: FileText,
  },
  'amc-reports': {
    title: 'AMC Reports',
    description: 'Download AMC summaries, complaints, renewals, and revenue reports.',
    icon: BarChart3,
  },
  'installation-site-progress': {
    title: 'Site Progress',
    description: 'Track project progress, milestones, and progress percentage by site.',
    icon: BarChart3,
  },
  'installation-materials': {
    title: 'Material Inventory',
    description: 'View material allocation, stock status, and pending procurement items.',
    icon: ClipboardList,
  },
  'installation-engineers': {
    title: 'Engineers',
    description: 'Manage engineer allocation, assignment load, and site coverage.',
    icon: ShieldCheck,
  },
  'installation-documents': {
    title: 'Client Documents',
    description: 'Store approvals, site paperwork, and client sign-offs.',
    icon: FileText,
  },
  'installation-reports': {
    title: 'Installation Reports',
    description: 'Export progress, completion, and billing reports for installation projects.',
    icon: BarChart3,
  },
  'installation-certificates': {
    title: 'Completion Certificates',
    description: 'Generate and download completion certificates for finished projects.',
    icon: FileText,
  },
  'installation-billing': {
    title: 'Billing',
    description: 'Track billing milestones, invoices, and payment tracking for projects.',
    icon: FileText,
  },
};

const FeaturePage = () => {
  const { featureKey } = useParams();
  const { user } = useAuth();
  const feature = featureMap[featureKey] || {
    title: 'Feature Workspace',
    description: 'This module is part of the role-based workspace and will be expanded with live data.',
    icon: ClipboardList,
  };
  const Icon = feature.icon;

  const isAmcRole = ['ADMIN', 'AMC_MANAGER', 'CLIENT'].includes(user?.role);
  const accent = isAmcRole ? 'from-blue-600 to-teal-500' : 'from-slate-900 to-orange-500';
  const badge = isAmcRole ? 'AMC Workspace' : 'Installation Workspace';

  return (
    <div className="space-y-6">
      <div className={`rounded-3xl bg-gradient-to-br ${accent} p-8 text-white shadow-xl`}>
        <div className="flex items-center gap-4">
          <div className="rounded-2xl bg-white/15 p-4">
            <Icon size={34} />
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-white/80">{badge}</p>
            <h1 className="text-3xl font-bold">{feature.title}</h1>
            <p className="mt-2 max-w-2xl text-white/85">{feature.description}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-2xl bg-white p-6 shadow-md">
          <p className="text-sm font-medium text-gray-500">Status</p>
          <p className="mt-2 text-xl font-bold text-gray-900">Coming next</p>
          <p className="mt-1 text-sm text-gray-600">This workspace is wired into the role-based navigation and can be connected to live data next.</p>
        </div>
        <div className="rounded-2xl bg-white p-6 shadow-md">
          <p className="text-sm font-medium text-gray-500">Access</p>
          <p className="mt-2 text-xl font-bold text-gray-900">Role specific</p>
          <p className="mt-1 text-sm text-gray-600">The menu and route are shown only for the matching department login.</p>
        </div>
        <div className="rounded-2xl bg-white p-6 shadow-md">
          <p className="text-sm font-medium text-gray-500">Action</p>
          <p className="mt-2 text-xl font-bold text-gray-900">Ready for expansion</p>
          <p className="mt-1 text-sm text-gray-600">This placeholder keeps the navigation working while the module-specific API is added.</p>
        </div>
      </div>
    </div>
  );
};

export default FeaturePage;
