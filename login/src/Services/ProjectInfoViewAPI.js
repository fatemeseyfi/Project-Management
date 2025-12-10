import apiClient from './apiClient';

/**
 * دریافت اطلاعات پروژه از سرور
 * @param {string} projectId - شناسه پروژه
 * @returns {Promise} - داده‌های پروژه از سرور
 */
export const getProjectDetails = async (projectId) => {
  try {
    const response = await apiClient.get(`/project/${projectId}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching project details:', error);
    throw error;
  }
};

/**
 * به‌روزرسانی اطلاعات پروژه
 * @param {string} projectId - شناسه پروژه
 * @param {object} projectData - داده‌های جدید پروژه
 * @returns {Promise} - پاسخ سرور پس از به‌روزرسانی
 */
export const updateProjectDetails = async (projectId, projectData) => {
  try {
    const response = await apiClient.put(`/project/${projectId}`, projectData);
    return response.data;
  } catch (error) {
    console.error('Error updating project details:', error);
    throw error;
  }
};

/**
 * دریافت لیست نیازمندی‌های پروژه
 * @param {string} projectId - شناسه پروژه
 * @returns {Promise} - لیست نیازمندی‌ها
 */
export const getRequirements = async (projectId) => {
  try {
    const response = await apiClient.get(`/project/${projectId}/requirements`);
    return response.data;
  } catch (error) {
    console.error('Error fetching requirements:', error);
    throw error;
  }
};

/**
 * افزودن نیازمندی جدید به پروژه
 * @param {string} projectId - شناسه پروژه
 * @param {object} requirementData - اطلاعات نیازمندی جدید
 * @returns {Promise} - پاسخ سرور پس از افزودن
 */
export const addRequirement = async (projectId, requirementData) => {
  try {
    const response = await apiClient.post(`/project/${projectId}/requirements`, requirementData);
    return response.data;
  } catch (error) {
    console.error('Error adding requirement:', error);
    throw error;
  }
};

/**
 * دریافت لیست فازهای پروژه
 * @param {string} projectId - شناسه پروژه
 * @returns {Promise} - لیست فازها
 */
export const getPhases = async (projectId) => {
  try {
    const response = await apiClient.get(`/project/${projectId}/phases`);
    return response.data;
  } catch (error) {
    console.error('Error fetching phases:', error);
    throw error;
  }
};

/**
 * دریافت لیست اعضای تیم پروژه
 * @param {string} projectId - شناسه پروژه
 * @returns {Promise} - لیست اعضای تیم
 */
export const getTeamMembers = async (projectId) => {
  try {
    const response = await apiClient.get(`/project/${projectId}/team`);
    return response.data;
  } catch (error) {
    console.error('Error fetching team members:', error);
    throw error;
  }
};
