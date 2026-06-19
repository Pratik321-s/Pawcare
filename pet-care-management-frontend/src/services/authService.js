import axiosInstance from '../api/axiosInstance';

export const authService = {
  register: async (data) => {
    const response = await axiosInstance.post('/api/auth/register', data);
    return response.data;
  },

  login: async (data) => {
    const response = await axiosInstance.post('/api/auth/login', data);
    return response.data;
  },
};
