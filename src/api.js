import axios from 'axios';

// Detect if running on localhost to set base API URL
const API_URL = "https://zi-art-server.vercel.app/api";
// const API_URL ='http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Get all products
export const getProducts = async () => {
  const response = await api.get('/products');
  return response.data;
};

// Get latest 5 featured products
export const getFeaturedProducts = async () => {
  const response = await api.get('/products/featured');
  return response.data;
};

// Create a new product (admin only)
export const createProduct = async (formData, password) => {
  const response = await api.post('/products', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
      'x-admin-password': password,
    },
  });
  return response.data;
};

// Delete a product (admin only)
export const deleteProduct = async (id, password) => {
  const response = await api.delete(`/products/${id}`, {
    headers: {
      'x-admin-password': password,
    },
  });
  return response.data;
};

export default api;
