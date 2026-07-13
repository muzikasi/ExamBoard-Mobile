import axios from './axios.js'

/**
 * Get exam questions with optional filters
 * @param {Object} params - { subject, grade }
 * @returns {Promise} - Array of exam questions
 */
export const getExamQuestions = async (params = {}) => {
  const response = await axios.get('/exam-questions', { params })
  return response.data
}

/**
 * Create exam question (Protected + Admin only)
 * @param {Object} data - {
 *   subject: string (required),
 *   grade: string (required),
 *   question: string (required),
 *   options: [string] (at least 2 required),
 *   correct: string|number (option text or index),
 *   explanation: string (optional)
 * }
 * @returns {Promise} - Created question
 */
export const createExamQuestion = async (data) => {
  const response = await axios.post('/exam-questions', data)
  return response.data
}
