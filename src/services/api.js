// src/services/api.js
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8080/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// INTERCEPTOR: antes de cada request, põe o token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('fintechToken'); // mesmo nome que vc usa no AuthContext
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

export default api;
