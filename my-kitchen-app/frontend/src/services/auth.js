import axios from 'axios';
const BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000';

export const signup = async (data) => {
  const res = await axios.post(`${BASE}/api/auth/signup`, data);
  return res.data;
};

export const login = async (data) => {
  const res = await axios.post(`${BASE}/api/auth/login`, data);
  return res.data;
};