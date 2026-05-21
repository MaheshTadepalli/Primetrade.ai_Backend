import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api/v1',
  headers: {
    'Content-Type': 'application/json'
  }
});

api.interceptors.request.use((config) => {
  const storedAuth = localStorage.getItem('task-auth');
  if (storedAuth) {
    const { token } = JSON.parse(storedAuth);
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const getErrorMessage = (error) =>
  error.response?.data?.errors?.[0]?.message || error.response?.data?.message || error.message || 'Request failed';

export default api;
