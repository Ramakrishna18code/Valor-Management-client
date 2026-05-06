import React, { useEffect, useState } from 'react';
import { Plus, Edit, Trash2, Search } from 'lucide-react';
import { breakdownAPI, clientAPI } from '../api';
import { useToast } from '../hooks/useToast';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';
import { formatDate, getStatusColor, getPriorityColor } from '../utils/formatting';
import { useAuth } from '../hooks/useAuth';
import { AlertTriangle, Hammer, ShieldAlert, ClipboardList } from 'lucide-react';

const priorityOptions = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'];
const statusOptions = ['PENDING', 'ASSIGNED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED'];

const BreakdownsPage = () => {
  const { user } = useAuth();
  const canManage = user?.role === 'ADMIN' || user?.role === 'AMC_MANAGER';
  const canWork = canManage || user?.role === 'TECHNICIAN';
  const [breakdowns, setBreakdowns] = useState([]);
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [selectedBreakdown, setSelectedBreakdown] = useState(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [formData, setFormData] = useState({
    clientId: '',
    amcContractId: '',
    complaintDescription: '',
    location: '',
    priority: 'LOW',
    reportedBy: '',
  });
  const [statusData, setStatusData] = useState({ status: 'PENDING', resolutionNotes: '', sparePartsUsed: '' });

  const { error: showError, success: showSuccess } = useToast();

  useEffect(() => {
    fetchBreakdowns();
    fetchClients();
  }, [currentPage]);

  const fetchClients = async () => {
    try {
      const response = await clientAPI.getAll(0, 100);
      setClients(response.data.data.content);
    } catch (err) {
      showError('Failed to load clients');
    }
  };

  const fetchBreakdowns = async () => {
    try {
      setLoading(true);
      const response = await breakdownAPI.getAll(currentPage, 20);
      setBreakdowns(response.data.data.content);
      setTotalPages(response.data.data.totalPages);
    } catch (err) {
      showError('Failed to load breakdowns');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await breakdownAPI.create({
        clientId: Number(formData.clientId),
        amcContractId: formData.amcContractId ? Number(formData.amcContractId) : null,
        complaintDescription: formData.complaintDescription,
        location: formData.location,
        priority: formData.priority,
        reportedBy: formData.reportedBy,
      });
      showSuccess('Breakdown ticket created successfully');
      setShowModal(false);
      resetForm();
      fetchBreakdowns();
    } catch (err) {
      showError('Failed to create breakdown');
    }
  };

  const handleDelete = async (id) => {
    if (confirm('Delete this breakdown ticket?')) {
      try {
        await breakdownAPI.delete(id);
        showSuccess('Breakdown deleted successfully');
        fetchBreakdowns();
      } catch (err) {
        showError('Failed to delete breakdown');
      }
    }
  };

  const handleStatusUpdate = async (e) => {
    e.preventDefault();
    try {
      await breakdownAPI.updateStatus(selectedBreakdown.id, statusData.status);
      if (statusData.resolutionNotes) {
        await breakdownAPI.updateResolutionNotes(selectedBreakdown.id, statusData.resolutionNotes, statusData.sparePartsUsed);
      }
      showSuccess('Breakdown updated successfully');
      setShowStatusModal(false);
      setSelectedBreakdown(null);
      resetStatusForm();
      fetchBreakdowns();
    } catch (err) {
      showError('Failed to update breakdown');
    }
  };

  const resetForm = () => {
    setFormData({
      clientId: '',
      amcContractId: '',
      complaintDescription: '',
      location: '',
      priority: 'LOW',
      reportedBy: '',
    });
  };

  const resetStatusForm = () => {
    setStatusData({ status: 'PENDING', resolutionNotes: '', sparePartsUsed: '' });
  };

  const openStatusModal = (breakdown) => {
    setSelectedBreakdown(breakdown);
    setShowStatusModal(true);
    setStatusData({
      status: breakdown.status || 'PENDING',
      resolutionNotes: breakdown.resolutionNotes || '',
      sparePartsUsed: breakdown.sparePartsUsed || '',
    });
  };

  const columns = [
    { key: 'ticketNumber', label: 'Ticket' },
    { key: 'reportedBy', label: 'Reported By' },
    { key: 'location', label: 'Location' },
    {
      key: 'priority',
      label: 'Priority',
      render: (value) => (
        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getPriorityColor(value)}`}>
          {value}
        </span>
      ),
    },
    { key: 'status', label: 'Status', render: (value) => (
      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(value)}`}>
        {value}
      </span>
    ) },
    { key: 'reportedDate', label: 'Reported', render: (value) => formatDate(value) },
  ];

  if (canWork) {
    columns.push({
      key: 'actions',
      label: 'Actions',
      render: (_, row) => (
        <div className="flex gap-2">
          <button onClick={() => openStatusModal(row)} className="p-2 rounded text-blue-600 hover:bg-blue-100">
            <Edit size={16} />
          </button>
          {canManage && (
            <button onClick={() => handleDelete(row.id)} className="p-2 rounded text-red-600 hover:bg-red-100">
              <Trash2 size={16} />
            </button>
          )}
        </div>
      ),
    });
  }

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-gradient-to-br from-slate-900 to-blue-700 p-8 text-white shadow-xl">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-white/70">Service Response Center</p>
            <h1 className="mt-2 text-3xl font-bold">Breakdown Control Tower</h1>
            <p className="mt-2 max-w-2xl text-white/85">Track complaints, assign technicians, and close service tickets with AMC-aware visibility.</p>
          </div>
          {canManage && (
            <button
              onClick={() => {
                resetForm();
                setShowModal(true);
              }}
              className="inline-flex items-center gap-2 rounded-full bg-white/15 px-5 py-3 font-medium text-white hover:bg-white/25"
            >
              <Plus size={18} />
              New Ticket
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="rounded-2xl bg-white p-5 shadow-md"><p className="text-sm text-gray-500">Open Complaints</p><p className="mt-2 text-2xl font-bold">Service Queue</p></div>
        <div className="rounded-2xl bg-white p-5 shadow-md"><p className="text-sm text-gray-500">AMC Coverage</p><p className="mt-2 text-2xl font-bold">Covered vs Paid</p></div>
        <div className="rounded-2xl bg-white p-5 shadow-md"><p className="text-sm text-gray-500">Tech Dispatch</p><p className="mt-2 text-2xl font-bold">Assignment Ready</p></div>
        <div className="rounded-2xl bg-white p-5 shadow-md"><p className="text-sm text-gray-500">Emergency</p><p className="mt-2 text-2xl font-bold">Critical Alerts</p></div>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-3 text-gray-400" size={20} />
        <input
          type="text"
          placeholder="Filter breakdowns..."
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      <DataTable
        columns={columns}
        data={breakdowns}
        loading={loading}
        totalPages={totalPages}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
      />

      {canManage && (
      <Modal
        isOpen={showModal}
        title="New Breakdown Ticket"
        onClose={() => {
          setShowModal(false);
          resetForm();
        }}
        onSubmit={handleSubmit}
      >
        <div className="grid grid-cols-1 gap-4">
          <select
            value={formData.clientId}
            required
            onChange={(e) => setFormData({ ...formData, clientId: e.target.value })}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="">Select Client</option>
            {clients.map((client) => (
              <option key={client.id} value={client.id}>{client.companyName}</option>
            ))}
          </select>
          <input
            type="text"
            placeholder="Reported by"
            value={formData.reportedBy}
            onChange={(e) => setFormData({ ...formData, reportedBy: e.target.value })}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <input
            type="text"
            placeholder="Location"
            required
            value={formData.location}
            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <textarea
            placeholder="Complaint description"
            required
            value={formData.complaintDescription}
            onChange={(e) => setFormData({ ...formData, complaintDescription: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            rows={4}
          />
          <select
            value={formData.priority}
            onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          >
            {priorityOptions.map((priority) => (
              <option key={priority} value={priority}>{priority}</option>
            ))}
          </select>
        </div>
      </Modal>
      )}

      {canWork && (
      <Modal
        isOpen={showStatusModal}
        title="Update Breakdowns"
        onClose={() => {
          setShowStatusModal(false);
          setSelectedBreakdown(null);
          resetStatusForm();
        }}
        onSubmit={handleStatusUpdate}
      >
        <div className="grid grid-cols-1 gap-4">
          <select
            value={statusData.status}
            onChange={(e) => setStatusData({ ...statusData, status: e.target.value })}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          >
            {statusOptions.map((status) => (
              <option key={status} value={status}>{status}</option>
            ))}
          </select>
          <textarea
            placeholder="Resolution notes"
            value={statusData.resolutionNotes}
            onChange={(e) => setStatusData({ ...statusData, resolutionNotes: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            rows={4}
          />
          <textarea
            placeholder="Spare parts used"
            value={statusData.sparePartsUsed}
            onChange={(e) => setStatusData({ ...statusData, sparePartsUsed: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            rows={2}
          />
        </div>
      </Modal>
      )}
    </div>
  );
};

export default BreakdownsPage;
