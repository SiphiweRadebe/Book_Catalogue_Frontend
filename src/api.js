// src/api.js
import axios from 'axios';

// Use HTTP for development to avoid SSL issues
const API_URL = 'http://localhost:7152/api';

// Add request interceptor for debugging
axios.interceptors.request.use(
  config => {
    console.log('Making request to:', config.url);
    return config;
  },
  error => {
    console.error('Request error:', error);
    return Promise.reject(error);
  }
);

// Add response interceptor for debugging
axios.interceptors.response.use(
  response => {
    console.log('Response received:', response.data);
    return response;
  },
  error => {
    console.error('Response error:', error);
    return Promise.reject(error);
  }
);

export const getBooks = () => axios.get(`${API_URL}/Books`);
export const getBookById = (id) => axios.get(`${API_URL}/Books/${id}`);
export const addBook = (book) => axios.post(`${API_URL}/Books`, book);
export const updateBook = (id, book) => axios.put(`${API_URL}/Books/${id}`, book);
export const deleteBook = (id) => axios.delete(`${API_URL}/Books/${id}`);