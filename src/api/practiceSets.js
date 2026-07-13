import axios from './axios.js'

/**
 * Get all practice sets
 * @param {Object} params - Optional query parameters
 * @returns {Promise} - Array of practice sets
 */
export const getPracticeSets = async (params = {}) => {
  const response = await axios.get('/practice-sets', { params })
  return response.data
}

/**
 * Create practice set
 * @param {Object} data - {
 *   subject: string (required),
 *   grade: string (required),
 *   description: string (optional),
 *   questions: [
 *     {
 *       question: string,
 *       options: [string],
 *       answer: string,
 *       explanation: string
 *     }
 *   ] (at least 1 required)
 * }
 * @returns {Promise} - Created practice set
 */
export const createPracticeSet = async (data) => {
  const response = await axios.post('/practice-sets', data)
  return response.data
}

/**
 * Update practice set
 * @param {string} id - Practice set ID
 * @param {Object} data - Partial fields to update
 * @returns {Promise} - Updated practice set
 */
export const updatePracticeSet = async (id, data) => {
  const response = await axios.put(`/practice-sets/${id}`, data)
  return response.data
}

/**
 * Delete practice set
 * @param {string} id - Practice set ID
 * @returns {Promise}
 */
export const deletePracticeSet = async (id) => {
  const response = await axios.delete(`/practice-sets/${id}`)
  return response.data
}
