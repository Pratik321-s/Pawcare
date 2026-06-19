import axiosInstance from '../api/axiosInstance';

export const petService = {
  getAll: async () => {
    const response = await axiosInstance.get('/api/pets');
    return response.data;
  },

  getById: async (id) => {
    const response = await axiosInstance.get(`/api/pets/${id}`);
    return response.data;
  },

  create: async (data) => {
    const response = await axiosInstance.post('/api/pets', data);
    return response.data;
  },

  update: async (id, data) => {
    const response = await axiosInstance.put(`/api/pets/${id}`, data);
    return response.data;
  },

  delete: async (id) => {
    const response = await axiosInstance.delete(`/api/pets/${id}`);
    return response.data;
  },
};
