import axios from './axios.js'

// ========== USER REGISTRATION & LOGIN ==========

/**
 * Register a new user
 * @param {Object} data - { firstName, lastName, email, password, grade }
 * @returns {Promise} - Registration response
 */
export const registerUser = async (data) => {
  const response = await axios.post('/auth/register', data)
  return response.data
}

/**
 * Login user
 * @param {Object} data - { email, password }
 * @returns {Promise} - { _id, name, email, role, token }
 */
export const loginUser = async (data) => {
  const response = await axios.post('/auth/login', data)
  return response.data
}

// ========== EMAIL VERIFICATION ==========

/**
 * Verify email with OTP
 * @param {Object} data - { email, otp }
 * @returns {Promise}
 */
export const verifyOTP = async (data) => {
  const response = await axios.post('/auth/verify-otp', data)
  return response.data
}

/**
 * Verify email with token link
 * @param {string} token - Verification token from email link
 * @returns {Promise}
 */
export const verifyEmailWithLink = async (token) => {
  const response = await axios.get(`/auth/verify-email/${token}`)
  return response.data
}

/**
 * Resend OTP for unverified account
 * @param {Object} data - { email }
 * @returns {Promise}
 */
export const resendOTPCode = async (data) => {
  const response = await axios.post('/auth/resend-otp', data)
  return response.data
}

// ========== ACCOUNT ACTIVATION ==========

/**
 * Resend activation OTP for deactivated account
 * @param {Object} data - { email }
 * @returns {Promise}
 */
export const resendActivationOTP = async (data) => {
  const response = await axios.post('/auth/resend-activation-otp', data)
  return response.data
}

/**
 * Activate a deactivated account
 * @param {Object} data - { email, otp }
 * @returns {Promise}
 */
export const activateAccount = async (data) => {
  const response = await axios.post('/auth/activate-account', data)
  return response.data
}

// ========== PROFILE MANAGEMENT ==========

/**
 * Get current user profile (Protected)
 * @returns {Promise} - User profile object
 */
export const getProfile = async () => {
  const response = await axios.get('/auth/profile')
  return response.data
}

/**
 * Update user profile (Protected)
 * @param {Object|FormData} data - { firstName, lastName, name, grade, photo }
 * @returns {Promise} - Updated user profile
 */
export const updateProfile = async (data) => {
  const response = await axios.put('/auth/profile', data, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })
  return response.data
}

/**
 * Change password (Protected)
 * @param {Object} data - { currentPassword, newPassword }
 * @returns {Promise}
 */
export const changePassword = async (data) => {
  const response = await axios.post('/auth/change-password', data)
  return response.data
}

// ========== PASSWORD RESET ==========

/**
 * Request password reset
 * @param {Object} data - { email }
 * @returns {Promise} - Sends reset code via email
 */
export const forgotPassword = async (data) => {
  const response = await axios.post('/auth/forgot-password', data)
  return response.data
}

/**
 * Reset password with code
 * @param {Object} data - { email, resetCode, newPassword, confirmPassword }
 * @returns {Promise}
 */
export const resetPassword = async (data) => {
  const response = await axios.post('/auth/reset-password', data)
  return response.data
}