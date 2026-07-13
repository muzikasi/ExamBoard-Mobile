import axios from './axios.js'

// ========== READ OPERATIONS ==========

/**
 * Get all materials with optional filters
 * @param {Object} params - { search, subject, year }
 * @returns {Promise} - Array of materials
 */
export const getMaterials = async (params = {}) => {
  const response = await axios.get('/materials', { params })
  return response.data
}

/**
 * Get single material by ID
 * @param {string} id - Material ID
 * @returns {Promise} - Material details
 */
export const getMaterial = async (id) => {
  const response = await axios.get(`/materials/${id}`)
  return response.data
}

// ========== CREATE OPERATION ==========

/**
 * Create new material (Protected)
 * Use FormData for file upload
 * @param {FormData} formData - { title, subject, type, grade, year, file }
 * @returns {Promise} - Created material with fileUrl
 */
export const createMaterial = async (formData) => {
  const response = await axios.post('/materials', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })
  return response.data
}

// ========== UPDATE OPERATION ==========

/**
 * Update material (Protected) - Owner or Admin only
 * @param {string} id - Material ID
 * @param {FormData} formData - Partial fields { title, subject, type, grade, year, file }
 * @returns {Promise} - Updated material
 */
export const updateMaterial = async (id, formData) => {
  const response = await axios.put(`/materials/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })
  return response.data
}

// ========== DELETE OPERATION ==========

/**
 * Delete material (Protected) - Owner or Admin only
 * @param {string} id - Material ID
 * @returns {Promise}
 */
export const deleteMaterial = async (id) => {
  const response = await axios.delete(`/materials/${id}`)
  return response.data
}

// ========== INTERACTION OPERATIONS ==========

/**
 * Upvote/Downvote material (Protected)
 * Toggle upvote status for current user
 * @param {string} id - Material ID
 * @returns {Promise} - { upvotes: number, upvoted: boolean }
 */
export const upvoteMaterial = async (id) => {
  const response = await axios.put(`/materials/${id}/upvote`)
  return response.data
}