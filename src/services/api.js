import apiClient from './axiosConfig';

export const createItem = async (item) => {  
  // Convert price to number and ensure it's in the correct format for backend
  const payload = {
    name: item.name,
    description: item.description,
    price: parseFloat(item.price), // Convert to number (matches Double in backend)
    category: item.category || "" // Send empty string if category is not selected
  };
  
  const response = await apiClient.post('/items', payload);
  return response.data;
};

export const getItems = async () => {
  const response = await apiClient.get('/items');
  return response.data;
};

export const getItemById = async (id) => {
  const response = await apiClient.get(`/items/${id}`);
  return response.data;
};