import axios from './axios.js'

// ========== READ OPERATIONS ==========

/**
 * Get all books
 * @param {Object} params - Optional query parameters
 * @returns {Promise} - Array of books
 */
export const getBooks = async (params = {}) => {
  const response = await axios.get('/books', { params })
  return response.data
}

/**
 * Get single book by ID
 * @param {string} id - Book ID
 * @returns {Promise} - Book details
 */
export const getBookById = async (id) => {
  const response = await axios.get(`/books/${id}`)
  return response.data
}

// ========== CREATE OPERATION (Admin only) ==========

/**
 * Create new book (Protected + Admin only)
 * Use FormData for file upload
 * @param {FormData} formData - { title, subject, grade, description, isbn, file }
 * @returns {Promise} - Created book with fileUrl
 */
export const createBook = async (formData) => {
  const response = await axios.post('/books', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })
  return response.data
}

// ========== UPDATE OPERATION (Admin only) ==========

/**
 * Update book (Protected + Admin only)
 * @param {string} id - Book ID
 * @param {FormData} formData - Partial fields { title, subject, grade, description, isbn, file }
 * @returns {Promise} - Updated book
 */
export const updateBook = async (id, formData) => {
  const response = await axios.put(`/books/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })
  return response.data
}

// ========== DELETE OPERATION (Admin only) ==========

/**
 * Delete book (Protected + Admin only)
 * @param {string} id - Book ID
 * @returns {Promise}
 */
export const deleteBook = async (id) => {
  const response = await axios.delete(`/books/${id}`)
  return response.data
}
