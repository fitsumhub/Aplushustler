import axios from 'axios';

const getBaseURL = () => {
  // If we're on localhost but on the Vite dev port, hit the backend directly
  // to bypass Vite's proxy limits for large body payloads (like images)
  if (typeof window !== 'undefined' && 
      (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') && 
      (window.location.port === '5176' || window.location.port === '5173' || window.location.port === '5179')) {
    return 'http://localhost:5000/api';
  }
  return '/api';
};

const api = axios.create({
  baseURL: getBaseURL(),
});

// Add a request interceptor to include the auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('admin_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;
