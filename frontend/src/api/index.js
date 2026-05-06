import axios from 'axios';

// Use Vite proxy in development by default. If VITE_API_BASE_URL is set, it will be used.
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Handle response
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.clear();
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth APIs
export const authAPI = {
  login: (email, password) =>
    api.post('/auth/login', { email, password }),
  refreshToken: (refreshToken) =>
    api.post('/auth/refresh', null, { params: { refreshToken } }),
};

// Client APIs
export const clientAPI = {
  getAll: (page = 0, size = 20) =>
    api.get('/clients', { params: { page, size } }),
  getById: (id) =>
    api.get(`/clients/${id}`),
  create: (data) =>
    api.post('/clients', data),
  update: (id, data) =>
    api.put(`/clients/${id}`, data),
  delete: (id) =>
    api.delete(`/clients/${id}`),
  search: (searchTerm, page = 0, size = 20) =>
    api.get('/clients/search', { params: { searchTerm, page, size } }),
  getByStatus: (status, page = 0, size = 20) =>
    api.get(`/clients/status/${status}`, { params: { page, size } }),
};

// AMC Contract APIs
export const amcAPI = {
  getAll: (page = 0, size = 20) =>
    api.get('/amc-contracts', { params: { page, size } }),
  getById: (id) =>
    api.get(`/amc-contracts/${id}`),
  create: (data) =>
    api.post('/amc-contracts', data),
  update: (id, data) =>
    api.put(`/amc-contracts/${id}`, data),
  delete: (id) =>
    api.delete(`/amc-contracts/${id}`),
  getByStatus: (status, page = 0, size = 20) =>
    api.get(`/amc-contracts/status/${status}`, { params: { page, size } }),
  getExpiring: () =>
    api.get('/amc-contracts/expiring/list'),
  checkExpiry: () =>
    api.post('/amc-contracts/check-expiry'),
};

// Installation APIs
export const installationAPI = {
  getAll: (page = 0, size = 20) =>
    api.get('/installations', { params: { page, size } }),
  getById: (id) =>
    api.get(`/installations/${id}`),
  create: (data) =>
    api.post('/installations', data),
  updateStatus: (id, status) =>
    api.put(`/installations/${id}/status`, null, { params: { status } }),
  delete: (id) =>
    api.delete(`/installations/${id}`),
  getByStatus: (status, page = 0, size = 20) =>
    api.get(`/installations/status/${status}`, { params: { page, size } }),
};

// Breakdown APIs
export const breakdownAPI = {
  getAll: (page = 0, size = 20) =>
    api.get('/breakdowns', { params: { page, size } }),
  getById: (id) =>
    api.get(`/breakdowns/${id}`),
  create: (data) =>
    api.post('/breakdowns', data),
  assignTechnician: (id, technicianId) =>
    api.put(`/breakdowns/${id}/assign`, null, { params: { technicianId } }),
  updateStatus: (id, status) =>
    api.put(`/breakdowns/${id}/status`, null, { params: { status } }),
  updateResolutionNotes: (id, resolutionNotes, sparePartsUsed) =>
    api.put(`/breakdowns/${id}/resolution`, null, {
      params: { resolutionNotes, sparePartsUsed }
    }),
  delete: (id) =>
    api.delete(`/breakdowns/${id}`),
  getByTechnician: (technicianId, page = 0, size = 20) =>
    api.get(`/breakdowns/technician/${technicianId}`, { params: { page, size } }),
  getByClient: (clientId, page = 0, size = 20) =>
    api.get(`/breakdowns/client/${clientId}`, { params: { page, size } }),
  getByStatus: (status, page = 0, size = 20) =>
    api.get(`/breakdowns/status/${status}`, { params: { page, size } }),
};

// Dashboard APIs
export const dashboardAPI = {
  getKPI: () =>
    api.get('/dashboard/kpi'),
  getMetrics: () =>
    api.get('/dashboard/kpi'),
};

export default api;
