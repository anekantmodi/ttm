import axios from 'axios';

// Points to Next.js API routes (same origin, no external server needed)
const api = axios.create({
  baseURL: '/api',
});

api.interceptors.request.use(
  (config) => {
    // localStorage is only available in browser; API routes don't need this
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
