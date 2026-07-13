import axios from './axios.js'

// ========== USER MANAGEMENT ==========

/**
 * Get all users (Protected + Admin only)
 * @returns {Promise} - Array of all users (without passwords)
 */
export const getAllUsers = async () => {
  const response = await axios.get('/admin/users')
  return response.data
}

/**
 * Deactivate user (Protected + Admin only)
 * @param {string} userId - User ID to deactivate
 * @returns {Promise}
 */
export const deactivateUser = async (userId) => {
  const response = await axios.put(`/admin/users/${userId}/deactivate`)
  return response.data
}

/**
 * Send activation OTP to user (Protected + Admin only)
 * Sends OTP via email for account reactivation
 * @param {string} userId - User ID
 * @returns {Promise}
 */
export const sendActivateOTP = async (userId) => {
  const response = await axios.post(`/admin/users/${userId}/send-activate-otp`)
  return response.data
}

/**
 * Activate user account (Protected + Admin only)
 * @param {string} userId - User ID to activate
 * @returns {Promise}
 */
export const activateUser = async (userId) => {
  const response = await axios.put(`/admin/users/${userId}/activate`)
  return response.data
}

// ========== MATERIAL MANAGEMENT ==========

/**
 * Get all materials (Admin view) (Protected + Admin only)
 * @returns {Promise} - Array of all materials with uploader info
 */
export const getAllMaterials = async () => {
  const response = await axios.get('/admin/materials')
  return response.data
}

/**
 * Delete any material (Protected + Admin only)
 * Admin can delete any material, not just their own
 * @param {string} materialId - Material ID to delete
 * @returns {Promise}
 */
export const deleteAnyMaterial = async (materialId) => {
  const response = await axios.delete(`/admin/materials/${materialId}`)
  return response.data
}

// ========== TEST ROUTES ==========

/**
 * Admin test route
 * @returns {Promise}
 */
export const testAdminRoute = async () => {
  const response = await axios.put('/admin/test')
  return response.data
}
