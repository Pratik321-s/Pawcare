import axiosInstance from '../api/axiosInstance';

export const medicalRecordService = {
  /**
   * Retrieves all medical records for a specific pet.
   *
   * @param {number|string} petId
   * @returns {Promise<Array>} List of medical records
   */
  getByPetId: async (petId) => {
    const response = await axiosInstance.get(`/api/pets/${petId}/medical-records`);
    return response.data;
  },

  /**
   * Retrieves a single medical record by ID.
   *
   * @param {number|string} id
   * @returns {Promise<Object>} The medical record object
   */
  getById: async (id) => {
    const response = await axiosInstance.get(`/api/medical-records/${id}`);
    return response.data;
  },

  /**
   * Creates a new medical record for a pet.
   *
   * @param {number|string} petId
   * @param {Object} data Medical record request payload
   * @returns {Promise<Object>} Created medical record
   */
  create: async (petId, data) => {
    const response = await axiosInstance.post(`/api/pets/${petId}/medical-records`, data);
    return response.data;
  },

  /**
   * Updates an existing medical record.
   *
   * @param {number|string} id
   * @param {Object} data Medical record update payload
   * @returns {Promise<Object>} Updated medical record
   */
  update: async (id, data) => {
    const response = await axiosInstance.put(`/api/medical-records/${id}`, data);
    return response.data;
  },

  /**
   * Deletes a medical record.
   *
   * @param {number|string} id
   * @returns {Promise<Object>} Response message
   */
  delete: async (id) => {
    const response = await axiosInstance.delete(`/api/medical-records/${id}`);
    return response.data;
  },
};
