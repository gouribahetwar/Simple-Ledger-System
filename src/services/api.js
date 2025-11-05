import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API
export const authAPI = {
  register: (userData) => api.post('/auth/register', userData),
  sendOTP: (credentials) => api.post('/auth/send-otp', credentials),
  verifyOTP: (otpData) => api.post('/auth/verify-otp', otpData),
};

// Admin API
export const adminAPI = {
  getUsers: () => api.get('/admin/users'),
  addPackage: (packageData) => api.post('/admin/packages', packageData),
  getPackages: () => api.get('/admin/packages'),
  distributeFunds: (percentage) => api.post('/admin/distribute-funds', { percentage }),
  getTransactions: () => api.get('/admin/transactions'),
  getWithdrawals: () => api.get('/admin/withdrawals'),
  updateWithdrawal: (id, status) => api.put(`/admin/withdrawals/${id}`, { status }),
};

// User API
export const userAPI = {
  getProfile: () => api.get('/user/profile'),
  getTransactions: () => api.get('/user/transactions'),
  requestWithdrawal: (amount) => api.post('/user/withdraw', { amount }),
  getWithdrawals: () => api.get('/user/withdrawals'),
};

export default api;