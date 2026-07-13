# Mobile App - Backend Integration Guide

Your React Native mobile app is now fully integrated with the backend! All configurations are set up to work seamlessly.

## 📋 Quick Setup

### 1. **Determine Your Backend URL**

Find your PC's local network IP address:

**Windows:**
```powershell
ipconfig
```
Look for "IPv4 Address" under your active network connection (e.g., `192.168.x.x`)

**Example:**
```
IPv4 Address . . . . . . . . . . . : 192.168.1.5
```

### 2. **Update Mobile App Configuration**

Open `src/config.js` and set the correct BASE_URL:

```javascript
const BASE_URL = 'http://YOUR_PC_IP:5000/api'
// Example: 'http://192.168.1.5:5000/api'
```

### 3. **Choose Your Environment**

| Environment | URL | Use Case |
|-------------|-----|----------|
| **Local Network** | `http://192.168.1.5:5000/api` | Physical device on same WiFi |
| **Android Emulator** | `http://10.0.2.2:5000/api` | Android Studio emulator |
| **iOS Simulator** | `http://localhost:5000/api` | iPhone simulator on Mac |
| **Remote Server** | `https://your-domain.com/api` | Production server |

## 🔌 Available API Endpoints

### Authentication
```javascript
import { 
  registerUser, 
  loginUser, 
  verifyOTP, 
  getProfile, 
  resendOTPCode 
} from './src/api/auth.js'
```

### Materials
```javascript
import { 
  getMaterials, 
  getMaterial, 
  createMaterial, 
  upvoteMaterial, 
  deleteMaterial 
} from './src/api/materials.js'
```

### Bookmarks
```javascript
import { 
  getBookmarks, 
  addBookmark, 
  removeBookmark 
} from './src/api/bookmarks.js'
```

### Books
```javascript
import { 
  getBooks, 
  getBookById, 
  createBook, 
  updateBook, 
  deleteBook 
} from './src/api/books.js'
```

### Exam Questions
```javascript
import { 
  getExamQuestions, 
  createExamQuestion 
} from './src/api/examQuestions.js'
```

### Practice Sets
```javascript
import { 
  getPracticeSets, 
  createPracticeSet, 
  updatePracticeSet, 
  deletePracticeSet 
} from './src/api/practiceSets.js'
```

## ✅ Features Included

- ✅ **Automatic Token Management**: JWT tokens are automatically added to all requests via interceptors
- ✅ **AsyncStorage Integration**: Tokens are securely stored on the device
- ✅ **Error Handling**: Built-in error handling for all API calls
- ✅ **Multipart Form Data**: File uploads supported for materials and books
- ✅ **Environment Configuration**: Easy switching between environments

## 🚀 Starting the Backend

Make sure your backend is running before testing:

```bash
cd d:\exam-prep-backend
npm start
# or for development with auto-reload
npm run dev
```

## 📱 Testing the Integration

1. **Start backend**:
   ```bash
   npm run dev
   ```

2. **Run mobile app**:
   ```bash
   cd D:\exam-prep-mobile
   npm start
   # Choose your platform: a (android), i (ios), w (web)
   ```

3. **Test an API call** in your screens:
   ```javascript
   import { getMaterials } from '../api/materials.js'
   
   const fetchMaterials = async () => {
     try {
       const data = await getMaterials()
       console.log(data)
     } catch (error) {
       console.error(error)
     }
   }
   ```

## 🔐 Authentication Flow

1. User registers/logs in via `loginUser(credentials)`
2. Backend returns JWT token
3. Mobile app stores token in AsyncStorage
4. All subsequent requests automatically include the token in the `Authorization` header
5. Protected endpoints require valid token

## 🛠️ Troubleshooting

### Connection Refused
- **Check backend is running**: `npm run dev` in backend folder
- **Check PC IP**: Use `ipconfig` to find correct IP
- **Firewall**: Ensure port 5000 is not blocked

### Token Errors
- **Clear AsyncStorage**: Check AuthContext for logout/clearance logic
- **Check token expiry**: Backend may have token expiration

### CORS Errors
- **Already configured**: Backend has CORS enabled for localhost:3000 and localhost:5173
- **For mobile**: CORS typically doesn't apply to native apps

### File Upload Issues
- **Check file size**: Backend limit is 10MB
- **Supported formats**: PDF and image files for materials/books

## 📚 Backend Routes Reference

```
POST   /api/auth/register              - Register user
POST   /api/auth/login                 - Login user
POST   /api/auth/verify-otp            - Verify OTP
GET    /api/auth/profile               - Get user profile (protected)
PUT    /api/auth/profile               - Update profile (protected)

GET    /api/materials                  - Get all materials
GET    /api/materials/:id              - Get single material
POST   /api/materials                  - Create material (protected)
PUT    /api/materials/:id/upvote       - Upvote material

GET    /api/bookmarks                  - Get user bookmarks (protected)
POST   /api/bookmarks/:id              - Add bookmark (protected)
DELETE /api/bookmarks/:id              - Remove bookmark (protected)

GET    /api/books                      - Get all books
GET    /api/books/:id                  - Get book details
POST   /api/books                      - Create book (admin, protected)
PUT    /api/books/:id                  - Update book (admin, protected)
DELETE /api/books/:id                  - Delete book (admin, protected)

GET    /api/exam-questions             - Get exam questions
POST   /api/exam-questions             - Create question (admin, protected)

GET    /api/practice-sets              - Get practice sets
POST   /api/practice-sets              - Create practice set
PUT    /api/practice-sets/:id          - Update practice set
DELETE /api/practice-sets/:id          - Delete practice set
```

## ✨ No Backend Changes Required

Your backend remains completely unchanged. The mobile app is configured to work with your existing API as-is. All integration is done on the mobile app side through:

- `src/config.js` - Configuration file
- `src/api/*.js` - API wrapper functions
- `src/api/axios.js` - HTTP client with auth interceptors

---

**Integration Status**: ✅ Ready to use!

For more details, refer to your backend README and API documentation.
