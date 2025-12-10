import apiClient from './apiClient';

/**
 * به‌روزرسانی اطلاعات فاز
 * @param {string} phaseId                                                          - شناسه فاز
 * @param {object} updatedData                                                      - اطلاعات به‌روزرسانی‌شده شامل `name`, `status`, و `date`
 * @returns {Promise}                                                               - پاسخ سرور پس از به‌روزرسانی
 */
export const updatePhase = async (phaseId, updatedData) => {
  try {
    // ارسال درخواست PUT به سرور برای به‌روزرسانی فاز
    const response = await apiClient.put(`/phases/${phaseId}`, updatedData);
    return response.data;                                                           // بازگرداندن داده‌های به‌روزرسانی‌شده
  } catch (error) {
    console.error('Error updating phase:', error);                                  // نمایش خطا در صورت بروز مشکل
    throw error;                                                                    // پرتاب خطا برای مدیریت در لایه بالاتر
  }
};
