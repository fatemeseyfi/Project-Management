import apiClient from './apiClient';

/**
 * دریافت لیست فازها
 * @returns {Promise}                                                       - پاسخ سرور شامل لیست فازها
 */
export const fetchPhases = async () => {
  try {
    const response = await apiClient.get('/phases');
    return response.data;
  } catch (error) {
    console.error('Error fetching phases:', error);
    throw error;
  }
};

/**
 * افزودن فاز جدید
 * @param {object} phaseData                                                - اطلاعات فاز جدید
 * @returns {Promise}                                                       - پاسخ سرور پس از افزودن فاز
 */
export const addPhase = async (phaseData) => {
  try {
    const response = await apiClient.post('/phases', phaseData);
    return response.data;
  } catch (error) {
    console.error('Error adding phase:', error);
    throw error;
  }
};

/**
 * ویرایش فاز
 * @param {string} phaseId                                                  - شناسه فاز
 * @param {object} updatedData                                              - اطلاعات به‌روزرسانی‌شده
 * @returns {Promise}                                                       - پاسخ سرور پس از ویرایش فاز
 */
export const editPhase = async (phaseId, updatedData) => {
  try {
    const response = await apiClient.put(`/phases/${phaseId}`, updatedData);
    return response.data;
  } catch (error) {
    console.error('Error editing phase:', error);
    throw error;
  }
};

/**
 * حذف فاز
 * @param {string} phaseId                                                  - شناسه فاز
 * @returns {Promise}                                                       - پاسخ سرور پس از حذف فاز
 */
export const deletePhase = async (phaseId) => {
  try {
    const response = await apiClient.delete(`/phases/${phaseId}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting phase:', error);
    throw error;
  }
};

/**
 * گرفتن خروجی از فازها
 * @param {string} format                                                   - فرمت خروجی (word, PDF, DB)
 * @returns {Promise}                                                       - فایل خروجی
 */
export const exportPhases = async (format) => {
  try {
    const response = await apiClient.get(`/phases/export?format=${format}`, {
      responseType: 'blob',
    });
    return response.data;
  } catch (error) {
    console.error('Error exporting phases:', error);
    throw error;
  }
};
