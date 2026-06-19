import axiosInstance from '../api/axiosInstance';

export const appointmentService = {
  getAll: async () => {
    const response = await axiosInstance.get('/api/appointments');
    return response.data;
  },

  getById: async (id) => {
    const response = await axiosInstance.get(`/api/appointments/${id}`);
    return response.data;
  },

  create: async (data) => {
    const response = await axiosInstance.post('/api/appointments', data);
    return response.data;
  },

  update: async (id, data) => {
    const response = await axiosInstance.put(`/api/appointments/${id}`, data);
    return response.data;
  },

  delete: async (id) => {
    const response = await axiosInstance.delete(`/api/appointments/${id}`);
    return response.data;
  },

  updateStatus: async (id, status) => {
    const response = await axiosInstance.patch(`/api/appointments/${id}/status?status=${status}`);
    return response.data;
  },
};
