import axios from './axios.js'

/**
 * Get user's bookmarks (Protected)
 * @returns {Promise} - Array of bookmarked materials with details
 */
export const getBookmarks = async () => {
  const response = await axios.get('/bookmarks')
  return response.data
}

/**
 * Add material to bookmarks (Protected)
 * @param {string} id - Material ID to bookmark
 * @returns {Promise} - Created bookmark object
 */
export const addBookmark = async (id) => {
  const response = await axios.post(`/bookmarks/${id}`)
  return response.data
}

/**
 * Remove material from bookmarks (Protected)
 * @param {string} id - Material ID to remove from bookmarks
 * @returns {Promise}
 */
export const removeBookmark = async (id) => {
  const response = await axios.delete(`/bookmarks/${id}`)
  return response.data
}