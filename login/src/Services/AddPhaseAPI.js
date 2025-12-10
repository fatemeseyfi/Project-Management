import apiClient from './apiClient';

/**
 * افزودن فاز جدید به سرور
 * @param {object} phaseData                                                - اطلاعات فاز جدید شامل `name`, `status`, و `date`
 * @returns {Promise}                                                       - پاسخ سرور پس از افزودن فاز
 */
export const addPhase = async (phaseData) => {
  try {
    // ارسال درخواست POST به سرور برای افزودن فاز جدید
    const response = await apiClient.post('/phases', phaseData);
    return response.data;                                                   // بازگرداندن داده‌های ذخیره‌شده
  } catch (error) {
    console.error('Error adding phase:', error);                            // نمایش خطا در صورت بروز مشکل
    throw error;                                                            // پرتاب خطا برای مدیریت در لایه بالاتر
  }
};
