import React, { useEffect, useState } from 'react';
import { Plus, Edit, Trash2, Search } from 'lucide-react';
import { amcAPI, clientAPI } from '../api';
import { useToast } from '../hooks/useToast';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';
import { formatDate, getStatusColor } from '../utils/formatting';
import { useAuth } from '../hooks/useAuth';

const coverageOptions = ['BASIC', 'STANDARD', 'PREMIUM'];
const statusOptions = ['ACTIVE', 'EXPIRED', 'RENEWAL_DUE', 'SUSPENDED'];

const AmcContractsPage = () => {
  const { user, isAdmin, isClient } = useAuth();
  const canManage = isAdmin || user?.role === 'AMC_MANAGER';
  const [contracts, setContracts] = useState([]);
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [editingContract, setEditingContract] = useState(null);
  const [formData, setFormData] = useState({
    contractNumber: '',
    clientId: '',
    liftModel: '',
    capacityTonnes: '',
    installationDate: '',
    amcStartDate: '',
    amcEndDate: '',
    monthlyCharge: '',
    coverageType: 'BASIC',
    additionalMonths: 0,
    notes: '',
  });

  const { error: showError, success: showSuccess } = useToast();

  useEffect(() => {
    fetchContracts();
    fetchClients();
  }, [currentPage, searchTerm]);

  const fetchClients = async () => {
    try {
      const response = await clientAPI.getAll(0, 100);
      setClients(response.data.data.content);
    } catch (err) {
      showError('Failed to load client list');
    }
  };

  const fetchContracts = async () => {
    try {
      setLoading(true);
      const response = await amcAPI.getAll(currentPage, 20);
      setContracts(response.data.data.content);
      setTotalPages(response.data.data.totalPages);
    } catch (err) {
      showError('Failed to load AMC contracts');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const payload = {
        ...formData,
        capacityTonnes: Number(formData.capacityTonnes),
        monthlyCharge: Number(formData.monthlyCharge),
        additionalMonths: Number(formData.additionalMonths),
      };

      if (editingContract) {
        await amcAPI.update(editingContract.id, payload);
        showSuccess('AMC contract updated successfully');
      } else {
        await amcAPI.create(payload);
        showSuccess('AMC contract created successfully');
      }
      setShowModal(false);
      resetForm();
      fetchContracts();
    } catch (err) {
      showError('Failed to save AMC contract');
    }
  };

  const handleDelete = async (id) => {
    if (confirm('Delete this AMC contract?')) {
      try {
        await amcAPI.delete(id);
        showSuccess('AMC contract deleted successfully');
        fetchContracts();
      } catch (err) {
        showError('Failed to delete AMC contract');
      }
    }
  };

  const resetForm = () => {
    setEditingContract(null);
    setFormData({
      contractNumber: '',
      clientId: '',
      liftModel: '',
      capacityTonnes: '',
      installationDate: '',
      amcStartDate: '',
      amcEndDate: '',
      monthlyCharge: '',
      coverageType: 'BASIC',
      additionalMonths: 0,
      notes: '',
    });
  };

  const handleEdit = (contract) => {
    setEditingContract(contract);
    setFormData({
      contractNumber: contract.contractNumber || '',
      clientId: contract.clientId || '',
      liftModel: contract.liftModel || '',
      capacityTonnes: contract.capacityTonnes || '',
      installationDate: contract.installationDate ? contract.installationDate : '',
      amcStartDate: contract.amcStartDate ? contract.amcStartDate : '',
      amcEndDate: contract.amcEndDate ? contract.amcEndDate : '',
      monthlyCharge: contract.monthlyCharge || '',
      coverageType: contract.coverageType || 'BASIC',
      additionalMonths: contract.additionalMonths || 0,
      notes: contract.notes || '',
    });
    setShowModal(true);
  };

  const columns = [
    { key: 'contractNumber', label: 'Contract #' },
    { key: 'clientName', label: 'Client' },
    { key: 'liftModel', label: 'Lift Model' },
    {
      key: 'status',
      label: 'Status',
      render: (value) => (
        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(value)}`}>
          {value}
        </span>
      ),
    },
    { key: 'amcStartDate', label: 'Start', render: (value) => formatDate(value) },
    { key: 'amcEndDate', label: 'End', render: (value) => formatDate(value) },
    {
      key: 'daysUntilExpiry',
      label: 'Expires In',
      render: (value) => (
        <span className={`px-3 py-1 rounded-full text-sm font-medium ${value <= 30 ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
          {value === 0 ? 'Today' : `${value} day${value === 1 ? '' : 's'}`}
        </span>
      ),
    },
    { key: 'monthlyCharge', label: 'Monthly Charge' },
  ];

  if (canManage) {
    columns.push({
      key: 'actions',
      label: 'Actions',
      render: (_, row) => (
        <div className="flex gap-2">
          <button onClick={() => handleEdit(row)} className="p-2 hover:bg-blue-100 text-blue-600 rounded">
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
          <h1 className="text-3xl font-bold">{isClient ? 'My AMC Contracts' : 'AMC Contracts'}</h1>
          <p className="text-gray-600">
            {isClient
              ? 'View your contract status, coverage, and renewal dates.'
              : 'Manage AMC contracts, coverage, and renewals.'}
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
            New Contract
          </button>
        )}
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-3 text-gray-400" size={20} />
        <input
          type="text"
          placeholder="Search contracts..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(0);
          }}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      <DataTable
        columns={columns}
        data={contracts}
        loading={loading}
        totalPages={totalPages}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
      />

      {canManage && (
        <Modal
          isOpen={showModal}
          title={editingContract ? 'Edit AMC Contract' : 'New AMC Contract'}
          onClose={() => {
            setShowModal(false);
            resetForm();
          }}
          onSubmit={handleSubmit}
          submitText={editingContract ? 'Update' : 'Create'}
        >
          <div className="grid grid-cols-1 gap-4">
          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Contract Number"
              required
              value={formData.contractNumber}
              onChange={(e) => setFormData({ ...formData, contractNumber: e.target.value })}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <select
              value={formData.clientId}
              required
              onChange={(e) => setFormData({ ...formData, clientId: Number(e.target.value) })}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="">Select Client</option>
              {clients.map((client) => (
                <option key={client.id} value={client.id}>
                  {client.companyName}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Lift Model"
              value={formData.liftModel}
              onChange={(e) => setFormData({ ...formData, liftModel: e.target.value })}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <input
              type="number"
              placeholder="Capacity Tonnes"
              value={formData.capacityTonnes}
              onChange={(e) => setFormData({ ...formData, capacityTonnes: e.target.value })}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <input
              type="date"
              placeholder="Installation Date"
              value={formData.installationDate}
              onChange={(e) => setFormData({ ...formData, installationDate: e.target.value })}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <input
              type="date"
              placeholder="Start Date"
              required
              value={formData.amcStartDate}
              onChange={(e) => setFormData({ ...formData, amcStartDate: e.target.value })}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <input
              type="date"
              placeholder="End Date"
              required
              value={formData.amcEndDate}
              onChange={(e) => setFormData({ ...formData, amcEndDate: e.target.value })}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <input
              type="number"
              placeholder="Monthly Charge"
              required
              value={formData.monthlyCharge}
              onChange={(e) => setFormData({ ...formData, monthlyCharge: e.target.value })}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <select
              value={formData.coverageType}
              onChange={(e) => setFormData({ ...formData, coverageType: e.target.value })}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {coverageOptions.map((coverage) => (
                <option key={coverage} value={coverage}>{coverage}</option>
              ))}
            </select>
            <input
              type="number"
              placeholder="Additional Months"
              value={formData.additionalMonths}
              onChange={(e) => setFormData({ ...formData, additionalMonths: e.target.value })}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

            <textarea
              placeholder="Notes"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              rows={4}
            />
          </div>
        </Modal>
      )}

      {!canManage && (
        <div className="rounded-xl border border-blue-100 bg-blue-50 p-4 text-sm text-blue-900">
          Client view is read-only and shows only contracts linked to your account.
        </div>
      )}
    </div>
  );
};

export default AmcContractsPage;
