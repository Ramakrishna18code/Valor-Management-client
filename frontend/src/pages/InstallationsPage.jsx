import React, { useEffect, useState } from 'react';
import { Plus, Edit, Trash2, Search } from 'lucide-react';
import { installationAPI, clientAPI } from '../api';
import { useToast } from '../hooks/useToast';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';
import { formatDate, getStatusColor } from '../utils/formatting';
import { useAuth } from '../hooks/useAuth';

const statusOptions = ['PLANNED', 'ONGOING', 'COMPLETED', 'ON_HOLD', 'CANCELLED'];

const InstallationsPage = () => {
  const { user, isAdmin, isTechnician } = useAuth();
  const canManage = isAdmin || user?.role === 'INSTALLATION_MANAGER';
  const canUpdateStatus = canManage || user?.role === 'SITE_ENGINEER';
  const [installations, setInstallations] = useState([]);
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [editingInstallation, setEditingInstallation] = useState(null);
  const [selectedInstallation, setSelectedInstallation] = useState(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [formData, setFormData] = useState({
    clientId: '',
    projectName: '',
    projectNumber: '',
    liftModel: '',
    capacityTonnes: '',
    location: '',
    plannedStartDate: '',
    contractorName: '',
    contractValue: '',
  });
  const [statusData, setStatusData] = useState('PLANNED');

  const { error: showError, success: showSuccess } = useToast();

  useEffect(() => {
    fetchInstallations();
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

  const fetchInstallations = async () => {
    try {
      setLoading(true);
      const response = await installationAPI.getAll(currentPage, 20);
      setInstallations(response.data.data.content);
      setTotalPages(response.data.data.totalPages);
    } catch (err) {
      showError('Failed to load installations');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setEditingInstallation(null);
    setFormData({
      clientId: '',
      projectName: '',
      projectNumber: '',
      liftModel: '',
      capacityTonnes: '',
      location: '',
      plannedStartDate: '',
      contractorName: '',
      contractValue: '',
    });
  };

  const resetStatusForm = () => {
    setStatusData('PLANNED');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        clientId: Number(formData.clientId),
        projectName: formData.projectName,
        projectNumber: formData.projectNumber,
        liftModel: formData.liftModel,
        capacityTonnes: Number(formData.capacityTonnes),
        location: formData.location,
        plannedStartDate: formData.plannedStartDate,
        contractorName: formData.contractorName,
        contractValue: Number(formData.contractValue),
      };

      if (editingInstallation) {
        await installationAPI.updateStatus(editingInstallation.id, statusData);
        showSuccess('Installation updated successfully');
      } else {
        await installationAPI.create(payload);
        showSuccess('Installation created successfully');
      }

      setShowModal(false);
      resetForm();
      fetchInstallations();
    } catch (err) {
      showError('Failed to save installation');
    }
  };

  const handleDelete = async (id) => {
    if (confirm('Delete this installation?')) {
      try {
        await installationAPI.delete(id);
        showSuccess('Installation deleted successfully');
        fetchInstallations();
      } catch (err) {
        showError('Failed to delete installation');
      }
    }
  };

  const openStatusModal = (installation) => {
    setSelectedInstallation(installation);
    setStatusData(installation.status || 'PLANNED');
    setShowStatusModal(true);
  };

  const handleStatusChange = async (e) => {
    e.preventDefault();
    try {
      await installationAPI.updateStatus(selectedInstallation.id, statusData);
      showSuccess('Installation status updated');
      setShowStatusModal(false);
      setSelectedInstallation(null);
      resetStatusForm();
      fetchInstallations();
    } catch (err) {
      showError('Failed to update installation status');
    }
  };

  const columns = [
    { key: 'projectNumber', label: 'Project #' },
    { key: 'projectName', label: 'Project Name' },
    { key: 'liftModel', label: 'Lift Model' },
    { key: 'location', label: 'Location' },
    { key: 'plannedStartDate', label: 'Planned Start', render: (value) => formatDate(value) },
    {
      key: 'status',
      label: 'Status',
      render: (value) => (
        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(value)}`}>
          {value}
        </span>
      ),
    },
  ];

  if (canManage) {
    columns.push({
      key: 'actions',
      label: 'Actions',
      render: (_, row) => (
        <div className="flex gap-2">
          <button onClick={() => openStatusModal(row)} className="p-2 hover:bg-blue-100 text-blue-600 rounded">
            <Edit size={16} />
          </button>
          <button onClick={() => handleDelete(row.id)} className="p-2 hover:bg-red-100 text-red-600 rounded">
            <Trash2 size={16} />
          </button>
        </div>
      ),
    });
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">{isTechnician ? 'Assigned Installations' : 'Installations'}</h1>
          <p className="text-gray-600">
            {isTechnician
              ? 'View the installation jobs assigned to your account.'
              : 'Manage installation projects, progress, and assignments.'}
          </p>
        </div>
        {canManage && (
          <button
            onClick={() => {
              resetForm();
              setShowModal(true);
            }}
            className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-blue-700"
          >
            <Plus size={20} />
            New Installation
          </button>
        )}
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-3 text-gray-400" size={20} />
        <input
          type="text"
          placeholder="Search installations..."
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      <DataTable
        columns={columns}
        data={installations}
        loading={loading}
        totalPages={totalPages}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
      />

      {canManage && (
        <Modal
          isOpen={showModal}
          title="New Installation"
          onClose={() => {
            setShowModal(false);
            resetForm();
          }}
          onSubmit={handleSubmit}
        >
          <div className="grid grid-cols-1 gap-4">
          <select
            required
            value={formData.clientId}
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
            placeholder="Project Name"
            required
            value={formData.projectName}
            onChange={(e) => setFormData({ ...formData, projectName: e.target.value })}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <input
            type="text"
            placeholder="Project Number"
            required
            value={formData.projectNumber}
            onChange={(e) => setFormData({ ...formData, projectNumber: e.target.value })}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <input
            type="text"
            placeholder="Lift Model"
            required
            value={formData.liftModel}
            onChange={(e) => setFormData({ ...formData, liftModel: e.target.value })}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <input
            type="number"
            placeholder="Capacity Tonnes"
            required
            value={formData.capacityTonnes}
            onChange={(e) => setFormData({ ...formData, capacityTonnes: e.target.value })}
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
          <div className="grid grid-cols-2 gap-4">
            <input
              type="date"
              placeholder="Planned Start Date"
              value={formData.plannedStartDate}
              onChange={(e) => setFormData({ ...formData, plannedStartDate: e.target.value })}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <input
              type="number"
              placeholder="Contract Value"
              value={formData.contractValue}
              onChange={(e) => setFormData({ ...formData, contractValue: e.target.value })}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
            <input
              type="text"
              placeholder="Contractor Name"
              value={formData.contractorName}
              onChange={(e) => setFormData({ ...formData, contractorName: e.target.value })}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </Modal>
      )}

      {canUpdateStatus && (
        <Modal
          isOpen={showStatusModal}
          title="Update Installation Status"
          onClose={() => {
            setShowStatusModal(false);
            setSelectedInstallation(null);
            resetStatusForm();
          }}
          onSubmit={handleStatusChange}
          submitText="Update Status"
        >
          <div className="grid grid-cols-1 gap-4">
            <select
              value={statusData}
              onChange={(e) => setStatusData(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {statusOptions.map((status) => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
          </div>
        </Modal>
      )}

      {!canManage && (
        <div className="rounded-xl border border-blue-100 bg-blue-50 p-4 text-sm text-blue-900">
          Technician view is read-only and shows only installations assigned to your account.
        </div>
      )}
    </div>
  );
};

export default InstallationsPage;
