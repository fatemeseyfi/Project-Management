import apiClient from './apiClient';

/**
 * به‌روزرسانی اطلاعات پروژه
 * @param {string} projectId                                                - شناسه پروژه
 * @param {object} updatedData                                              - اطلاعات به‌روزرسانی‌شده شامل نام، وضعیت، مدیر پروژه و ...
 * @returns {Promise}                                                       - پاسخ سرور پس از به‌روزرسانی
 */
export const updateProject = async (projectId, updatedData) => {
  try {
    // ارسال درخواست PUT به سرور برای به‌روزرسانی اطلاعات پروژه
    const response = await apiClient.put(`/projects/${projectId}`, updatedData);
    return response.data;                                                   // بازگرداندن داده‌های به‌روزرسانی‌شده
  } catch (error) {
    console.error('Error updating project:', error);                        // نمایش خطا در صورت بروز مشکل
    throw error;                                                            // پرتاب خطا برای مدیریت در لایه بالاتر
  }
};
