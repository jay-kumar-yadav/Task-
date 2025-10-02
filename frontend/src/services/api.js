import axios from 'axios';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle common errors
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (email, password) => api.post('/v1/auth/login', { email, password }),
  register: (userData) => api.post('/v1/auth/register', userData),
  getProfile: () => api.get('/v1/auth/me'),
  logout: () => api.post('/v1/auth/logout'),
};

// Tasks API
export const tasksAPI = {
  getTasks: (params = {}) => api.get('/v1/tasks', { params }),
  getTask: (id) => api.get(`/v1/tasks/${id}`),
  createTask: (taskData) => api.post('/v1/tasks', taskData),
  updateTask: (id, taskData) => api.put(`/v1/tasks/${id}`, taskData),
  deleteTask: (id) => api.delete(`/v1/tasks/${id}`),
  getTaskStats: () => api.get('/v1/tasks/stats'),
};

export default api;
