import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL;

// Auth API calls
export const register = (name, email, password) => {
  return axios.post(`${API_URL}/auth/register`, { name, email, password });
};

export const login = (email, password) => {
  return axios.post(`${API_URL}/auth/login`, { email, password });
};

// Expense API calls
export const getExpenses = (token) => {
  return axios.get(`${API_URL}/expenses`, {
    headers: { Authorization: `Bearer ${token}` },
  });
};

export const createExpense = (token, expenseData) => {
  return axios.post(`${API_URL}/expenses`, expenseData, {
    headers: { Authorization: `Bearer ${token}` },
  });
};

export const updateExpense = (token, id, expenseData) => {
  return axios.put(`${API_URL}/expenses/${id}`, expenseData, {
    headers: { Authorization: `Bearer ${token}` },
  });
};

export const deleteExpense = (token, id) => {
  return axios.delete(`${API_URL}/expenses/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
};

// Category API calls
export const getCategories = () => {
  return axios.get(`${API_URL}/categories`);
};
