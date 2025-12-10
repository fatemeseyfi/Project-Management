import apiClient from './apiClient';

/**
 * دریافت لیست نیازمندی‌ها
 * @returns {Promise}                                                       - پاسخ سرور شامل لیست نیازمندی‌ها
 */
export const fetchRequirements = async () => {
  try {
    const response = await apiClient.get('/requirements');
    return response.data;
  } catch (error) {
    console.error('Error fetching requirements:', error);
    throw error;
  }
};

/**
 * افزودن نیازمندی جدید
 * @param {object} requirementData                                          - اطلاعات نیازمندی جدید
 * @returns {Promise}                                                       - پاسخ سرور پس از افزودن نیازمندی
 */
export const addRequirement = async (requirementData) => {
  try {
    const response = await apiClient.post('/requirements', requirementData);
    return response.data;
  } catch (error) {
    console.error('Error adding requirement:', error);
    throw error;
  }
};

/**
 * ویرایش نیازمندی
 * @param {string} requirementId                                            - شناسه نیازمندی
 * @param {object} updatedData                                              - اطلاعات به‌روزرسانی‌شده
 * @returns {Promise}                                                       - پاسخ سرور پس از ویرایش نیازمندی
 */
export const editRequirement = async (requirementId, updatedData) => {
  try {
    const response = await apiClient.put(`/requirements/${requirementId}`, updatedData);
    return response.data;
  } catch (error) {
    console.error('Error editing requirement:', error);
    throw error;
  }
};

/**
 * حذف نیازمندی
 * @param {string} requirementId                                            - شناسه نیازمندی
 * @returns {Promise}                                                       - پاسخ سرور پس از حذف نیازمندی
 */
export const deleteRequirement = async (requirementId) => {
  try {
    const response = await apiClient.delete(`/requirements/${requirementId}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting requirement:', error);
    throw error;
  }
};

/**
 * گرفتن خروجی از نیازمندی‌ها
 * @param {string} format                                                   - فرمت خروجی (word, PDF, DB)
 * @returns {Promise}                                                       - فایل خروجی
 */
export const exportRequirements = async (format) => {
  try {
    const response = await apiClient.get(`/requirements/export?format=${format}`, {
      responseType: 'blob',
    });
    return response.data;
  } catch (error) {
    console.error('Error exporting requirements:', error);
    throw error;
  }
};
