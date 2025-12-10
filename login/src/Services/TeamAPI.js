import apiClient from './apiClient';

/**
 * دریافت لیست اعضای تیم
 * @returns {Promise} - پاسخ سرور شامل لیست اعضای تیم
 */
export const fetchMembers = async () => {
  try {
    const response = await apiClient.get('/members');
    return response.data;
  } catch (error) {
    console.error('Error fetching members:', error);
    throw error;
  }
};

/**
 * افزودن عضو جدید
 * @param {object} memberData - اطلاعات عضو جدید
 * @returns {Promise} - پاسخ سرور پس از افزودن عضو
 */
export const addMember = async (memberData) => {
  try {
    const response = await apiClient.post('/members', memberData);
    return response.data;
  } catch (error) {
    console.error('Error adding member:', error);
    throw error;
  }
};

/**
 * مشاهده جزئیات عضو
 * @param {string} memberId - شناسه عضو
 * @returns {Promise} - پاسخ سرور شامل جزئیات عضو
 */
export const getMemberDetails = async (memberId) => {
  try {
    const response = await apiClient.get(`/members/${memberId}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching member details:', error);
    throw error;
  }
};

/**
 * حذف عضو
 * @param {string} memberId - شناسه عضو
 * @returns {Promise} - پاسخ سرور پس از حذف عضو
 */
export const deleteMember = async (memberId) => {
  try {
    const response = await apiClient.delete(`/members/${memberId}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting member:', error);
    throw error;
  }
};

/**
 * گرفتن خروجی از اعضای تیم
 * @param {string} format - فرمت خروجی (word, PDF, DB)
 * @returns {Promise} - فایل خروجی
 */
export const exportMembers = async (format) => {
  try {
    const response = await apiClient.get(`/members/export?format=${format}`, {
      responseType: 'blob',
    });
    return response.data;
  } catch (error) {
    console.error('Error exporting members:', error);
    throw error;
  }
};
