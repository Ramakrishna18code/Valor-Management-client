import React, { useEffect, useState } from 'react';
import { Plus, Edit, Trash2, Search } from 'lucide-react';
import { clientAPI } from '../api';
import { useToast } from '../hooks/useToast';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';
import { formatDate } from '../utils/formatting';
import { useAuth } from '../hooks/useAuth';
import { Users, ClipboardList, BellRing, CreditCard } from 'lucide-react';

const ClientsPage = () => {
  const { user } = useAuth();
  const canManage = user?.role === 'ADMIN' || user?.role === 'AMC_MANAGER';
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [editingClient, setEditingClient] = useState(null);
  const [formData, setFormData] = useState({
    companyName: '',
    contactPerson: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    postalCode: '',
    gstNumber: '',
    monthlyServiceCharge: '',
    status: 'ACTIVE',
  });
  const { error: showError, success: showSuccess } = useToast();

  useEffect(() => {
    fetchClients();
  }, [currentPage, searchTerm]);

  const fetchClients = async () => {
    try {
      setLoading(true);
      const response = searchTerm
        ? await clientAPI.search(searchTerm, currentPage, 20)
        : await clientAPI.getAll(currentPage, 20);
      setClients(response.data.data.content);
      setTotalPages(response.data.data.totalPages);
    } catch (err) {
      showError('Failed to load clients');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingClient) {
        await clientAPI.update(editingClient.id, formData);
        showSuccess('Client updated successfully');
      } else {
        await clientAPI.create(formData);
        showSuccess('Client created successfully');
      }
      setShowModal(false);
      resetForm();
      fetchClients();
    } catch (err) {
      showError('Failed to save client');
    }
  };

  const handleDelete = async (id) => {
    if (confirm('Are you sure?')) {
      try {
        await clientAPI.delete(id);
        showSuccess('Client deleted successfully');
        fetchClients();
      } catch (err) {
        showError('Failed to delete client');
      }
    }
  };

  const resetForm = () => {
    setEditingClient(null);
    setFormData({
      companyName: '',
      contactPerson: '',
      email: '',
      phone: '',
      address: '',
      city: '',
      state: '',
      postalCode: '',
      gstNumber: '',
      monthlyServiceCharge: '',
      status: 'ACTIVE',
    });
  };

  const handleEdit = (client) => {
    setEditingClient(client);
    setFormData(client);
    setShowModal(true);
  };

  const columns = [
    {
      key: 'companyName',
      label: 'Company Name',
      sortable: true,
    },
    {
      key: 'contactPerson',
      label: 'Contact Person',
    },
    {
      key: 'email',
      label: 'Email',
    },
    {
      key: 'city',
      label: 'City',
    },
    {
      key: 'status',
      label: 'Status',
      render: (value) => (
        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
          value === 'ACTIVE' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
        }`}>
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
          <button
            onClick={() => handleEdit(row)}
            className="p-2 rounded text-blue-600 hover:bg-blue-100"
          >
            <Edit size={16} />
          </button>
          <button
            onClick={() => handleDelete(row.id)}
            className="p-2 rounded text-red-600 hover:bg-red-100"
          >
            <Trash2 size={16} />
          </button>
        </div>
      ),
    });
  }

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-gradient-to-br from-blue-600 to-teal-500 p-8 text-white shadow-xl">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-white/70">AMC Workspace</p>
            <h1 className="mt-2 text-3xl font-bold">Client Portfolio</h1>
            <p className="mt-2 max-w-2xl text-white/85">Manage AMC customers, contract-linked companies, and service-ready accounts.</p>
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
              New Client
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="rounded-2xl bg-white p-5 shadow-md"><p className="text-sm text-gray-500">Client Focus</p><p className="mt-2 text-2xl font-bold">AMC Accounts</p></div>
        <div className="rounded-2xl bg-white p-5 shadow-md"><p className="text-sm text-gray-500">Service Tracking</p><p className="mt-2 text-2xl font-bold">Contracts + Breakdowns</p></div>
        <div className="rounded-2xl bg-white p-5 shadow-md"><p className="text-sm text-gray-500">Renewals</p><p className="mt-2 text-2xl font-bold">Alerts Ready</p></div>
        <div className="rounded-2xl bg-white p-5 shadow-md"><p className="text-sm text-gray-500">Payments</p><p className="mt-2 text-2xl font-bold">Collections View</p></div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-3 text-gray-400" size={20} />
        <input
          type="text"
          placeholder="Search clients..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(0);
          }}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      {/* Table */}
      <DataTable
        columns={columns}
        data={clients}
        loading={loading}
        totalPages={totalPages}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
      />

      {canManage && (
        <Modal
          isOpen={showModal}
          title={editingClient ? 'Edit Client' : 'New Client'}
          onClose={() => {
            setShowModal(false);
            resetForm();
          }}
          onSubmit={handleSubmit}
          submitText={editingClient ? 'Update' : 'Create'}
        >
          <div className="grid grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Company Name"
            required
            value={formData.companyName}
            onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
            className="col-span-2 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <input
            type="text"
            placeholder="Contact Person"
            required
            value={formData.contactPerson}
            onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <input
            type="email"
            placeholder="Email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <input
            type="tel"
            placeholder="Phone"
            required
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <input
            type="text"
            placeholder="Address"
            required
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            className="col-span-2 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <input
            type="text"
            placeholder="City"
            required
            value={formData.city}
            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <input
            type="text"
            placeholder="State"
            required
            value={formData.state}
            onChange={(e) => setFormData({ ...formData, state: e.target.value })}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <input
            type="text"
            placeholder="GST Number"
            value={formData.gstNumber}
            onChange={(e) => setFormData({ ...formData, gstNumber: e.target.value })}
            className="col-span-2 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
        </Modal>
      )}
    </div>
  );
};

export default ClientsPage;
