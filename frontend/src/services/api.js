import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080/api',
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('interviewai_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response?.data?.message || 'Something went wrong';
    return Promise.reject(new Error(message));
  },
);

export const authApi = {
  login: (payload) => api.post('/auth/login', payload),
  register: (payload) => api.post('/auth/register', payload),
  verifyOtp: (payload) => api.post('/auth/verify-otp', payload),
  forgotPassword: (payload) => api.post('/auth/forgot-password', payload),
  googleLogin: (payload) => api.post('/auth/google', payload),
  me: () => api.get('/users/me'),
  updateProfile: (payload) => api.patch('/users/me', payload),
};

export const interviewApi = {
  summary: () => api.get('/analytics/dashboard'),
  createSession: (payload) => api.post('/interviews', payload),
  submitAnswer: (id, payload) => api.post(`/interviews/${id}/answer`, payload),
  completeSession: (id, payload) => api.post(`/interviews/${id}/complete`, payload),
  getHistory: () => api.get('/interviews/history'),
  getReport: (id) => api.get(`/reports/${id}`),
};

export const resumeApi = {
  upload: (file) => {
    const formData = new FormData();
    formData.append('resume', file);
    return api.post('/resume/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
};

export const adminApi = {
  getUsers: () => api.get('/admin/users'),
  getQuestions: () => api.get('/admin/questions'),
  createQuestion: (payload) => api.post('/admin/questions', payload),
  getReports: () => api.get('/admin/reports'),
  getRoles: () => api.get('/admin/roles'),
  getSettings: () => api.get('/admin/settings'),
};

export default api;
