/**
 * Complete API Export - All backend features available in mobile app
 * Import any function from this file for use in your components
 * 
 * Usage:
 * import { loginUser, getMaterials, getBookmarks } from '../api/index'
 */

// ========== AUTHENTICATION API ==========
export {
  // Registration & Login
  registerUser,
  loginUser,
  
  // Email Verification
  verifyOTP,
  verifyEmailWithLink,
  resendOTPCode,
  
  // Account Activation
  resendActivationOTP,
  activateAccount,
  
  // Profile Management
  getProfile,
  updateProfile,
  changePassword,
  
  // Password Reset
  forgotPassword,
  resetPassword,
} from './auth.js'

// ========== MATERIALS API ==========
export {
  // Read
  getMaterials,
  getMaterial,
  
  // Create
  createMaterial,
  
  // Update
  updateMaterial,
  
  // Delete
  deleteMaterial,
  
  // Interactions
  upvoteMaterial,
} from './materials.js'

// ========== BOOKMARKS API ==========
export {
  getBookmarks,
  addBookmark,
  removeBookmark,
} from './bookmarks.js'

// ========== BOOKS API ==========
export {
  getBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
} from './books.js'

// ========== EXAM QUESTIONS API ==========
export {
  getExamQuestions,
  createExamQuestion,
} from './examQuestions.js'

// ========== PRACTICE SETS API ==========
export {
  getPracticeSets,
  createPracticeSet,
  updatePracticeSet,
  deletePracticeSet,
} from './practiceSets.js'

// ========== ADMIN API ==========
export {
  // User Management
  getAllUsers,
  deactivateUser,
  sendActivateOTP,
  activateUser,
  
  // Material Management
  getAllMaterials,
  deleteAnyMaterial,
  
  // Testing
  testAdminRoute,
} from './admin.js'

// ========== DEFAULT AXIOS INSTANCE ==========
export { default as axiosInstance } from './axios.js'
