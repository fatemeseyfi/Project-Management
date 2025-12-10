import apiClient from './apiClient';

/**
 * حذف پروژه
 * @param {string} projectId - شناسه پروژه
 * @returns {Promise} - پاسخ سرور پس از حذف پروژه
 */
export const removeProject = async (projectId) => {
  try {
    const response = await apiClient.delete(`/projects/${projectId}`);
    return response.data;
  } catch (error) {
    console.error('Error removing project:', error);
    throw error;
  }
};

/**
 * شروع پروژه
 * @param {string} projectId - شناسه پروژه
 * @returns {Promise} - پاسخ سرور پس از شروع پروژه
 */
export const startProject = async (projectId) => {
  try {
    const response = await apiClient.post(`/projects/${projectId}/start`);
    return response.data;
  } catch (error) {
    console.error('Error starting project:', error);
    throw error;
  }
};

/**
 * توقف پروژه
 * @param {string} projectId - شناسه پروژه
 * @returns {Promise} - پاسخ سرور پس از توقف پروژه
 */
export const stopProject = async (projectId) => {
  try {
    const response = await apiClient.post(`/projects/${projectId}/stop`);
    return response.data;
  } catch (error) {
    console.error('Error stopping project:', error);
    throw error;
  }
};

/**
 * خاتمه دادن پروژه
 * @param {string} projectId - شناسه پروژه
 * @returns {Promise} - پاسخ سرور پس از خاتمه دادن به پروژه
 */
export const finishProject = async (projectId) => {
  try {
    const response = await apiClient.post(`/projects/${projectId}/finish`);
    return response.data;
  } catch (error) {
    console.error('Error finishing project:', error);
    throw error;
  }
};
