/**
 * API Configuration
 * Change BASE_URL based on your environment:
 * - Local development: 'http://YOUR_PC_IP:5000/api' (your machine's local network IP)
 * - Remote server: 'https://your-server.com/api'
 * - Localhost (on android emulator): 'http://10.0.2.2:5000/api'
 * - Localhost (on iOS simulator): 'http://localhost:5000/api'
 */

const BASE_URL = 'http://192.168.1.4:5000/api'

// For local development, you can detect the environment
// const BASE_URL = __DEV__ ? 'http://192.168.1.5:5000/api' : 'https://your-production-url.com/api'

export default {
  BASE_URL
}
