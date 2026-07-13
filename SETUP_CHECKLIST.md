# ✅ Integration Checklist - React Native Mobile App ↔ Backend

## Pre-Integration Verification

- [ ] Backend folder exists at: `d:\exam-prep-backend`
- [ ] Backend is a Node.js/Express server running on port 5000
- [ ] Mobile app folder exists at: `D:\exam-prep-mobile`
- [ ] Mobile app is a React Native/Expo project

## Integration Setup (All Complete ✅)

### Configuration Files Created:
- [x] `src/config.js` - Centralized API configuration
- [x] `.env.example` - Environment template
- [x] `INTEGRATION_GUIDE.md` - Complete integration documentation

### API Files Created/Updated:
- [x] `src/api/axios.js` - Updated to use config.js
- [x] `src/api/auth.js` - Authentication endpoints (already existed)
- [x] `src/api/materials.js` - Materials endpoints (already existed)
- [x] `src/api/bookmarks.js` - Bookmark endpoints (already existed)
- [x] `src/api/books.js` - **NEW** Book endpoints
- [x] `src/api/examQuestions.js` - **NEW** Exam question endpoints
- [x] `src/api/practiceSets.js` - **NEW** Practice set endpoints

## Next Steps for You

### 1️⃣ Find Your PC's Network IP

**On Windows:**
```powershell
ipconfig
```

Look for the IPv4 Address (something like `192.168.1.x` or `192.168.0.x`)

### 2️⃣ Update Configuration

Edit `D:\exam-prep-mobile\src\config.js` line 9:
```javascript
const BASE_URL = 'http://192.168.1.5:5000/api'  // <- Replace 192.168.1.5 with YOUR IP
```

### 3️⃣ Start the Backend

```bash
cd d:\exam-prep-backend
npm run dev
```

Wait for: `✅ Server running on port 5000`

### 4️⃣ Start the Mobile App

```bash
cd D:\exam-prep-mobile
npm start
```

Then press:
- `a` for Android emulator/device
- `i` for iOS simulator
- `w` for web preview

### 5️⃣ Test the Connection

In any screen, test with:
```javascript
import { getMaterials } from '../api/materials'

// In your component or useEffect:
const testConnection = async () => {
  try {
    const data = await getMaterials()
    console.log('✅ Connected to backend!', data)
  } catch (error) {
    console.error('❌ Connection failed:', error.message)
  }
}
```

## Backend Endpoints Summary

### Public Endpoints (No Auth Required)
- `GET /api/books` - List all books
- `GET /api/materials` - List all materials
- `GET /api/exam-questions` - List exam questions
- `GET /api/practice-sets` - List practice sets
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Protected Endpoints (Requires JWT Token)
- `GET /api/auth/profile` - Get logged-in user profile
- `PUT /api/auth/profile` - Update profile
- `POST /api/auth/change-password` - Change password
- `GET /api/bookmarks` - Get user's bookmarks
- `POST /api/bookmarks/:id` - Add bookmark
- `DELETE /api/bookmarks/:id` - Remove bookmark
- `POST /api/materials` - Create material
- `PUT /api/materials/:id/upvote` - Upvote material

### Admin Endpoints (Requires Admin Role + JWT)
- `POST /api/books` - Create book
- `PUT /api/books/:id` - Update book
- `DELETE /api/books/:id` - Delete book
- `POST /api/exam-questions` - Create exam question

## Architecture Overview

```
┌─────────────────────────────┐
│   React Native Mobile App   │
│   (D:\exam-prep-mobile)     │
└──────────────┬──────────────┘
               │
        (HTTP/HTTPS)
        (with JWT token)
               │
    ┌──────────▼──────────┐
    │  src/config.js      │
    │  (API Base URL)     │
    └──────────┬──────────┘
               │
    ┌──────────▼──────────────┐
    │  src/api/axios.js       │
    │  (HTTP client with auth)│
    └──────────┬──────────────┘
               │
    ┌──────────▼──────────────┐
    │  src/api/*.js          │
    │  (API functions)       │
    └──────────┬──────────────┘
               │
               ▼
┌─────────────────────────────┐
│  Express Backend Server     │
│  (d:\exam-prep-backend)     │
│  Port: 5000                 │
└──────────────┬──────────────┘
               │
               ▼
    ┌──────────────────────┐
    │  MongoDB Database    │
    │  (Connected via URI) │
    └──────────────────────┘
```

## Troubleshooting

| Problem | Solution |
|---------|----------|
| **Connection refused** | Check backend is running with `npm run dev` |
| **Can't find PC IP** | Run `ipconfig` in Windows terminal |
| **Firewall blocking** | Add port 5000 to Windows Defender exceptions |
| **Token not persisting** | Check AsyncStorage is working in AuthContext |
| **CORS errors (Web)** | Backend CORS is configured for localhost:3000 and :5173 |
| **File uploads fail** | Check file size < 10MB and format is PDF or image |

## What's NOT Changed

✅ Backend server code remains unchanged
✅ Backend routes unchanged  
✅ Backend database unchanged
✅ Backend authentication logic unchanged
✅ Backend middleware unchanged

Only the mobile app was configured to communicate with your backend!

## File Structure After Integration

```
D:\exam-prep-mobile/
├── src/
│   ├── api/
│   │   ├── axios.js          (Updated - uses config.js)
│   │   ├── auth.js           (Unchanged)
│   │   ├── materials.js      (Unchanged)
│   │   ├── bookmarks.js      (Unchanged)
│   │   ├── books.js          (NEW)
│   │   ├── examQuestions.js  (NEW)
│   │   └── practiceSets.js   (NEW)
│   ├── config.js             (NEW - Configuration)
│   ├── context/
│   ├── navigation/
│   ├── screens/
│   └── components/
├── .env.example              (NEW - Environment template)
├── INTEGRATION_GUIDE.md       (NEW - Full documentation)
├── package.json
└── ...
```

## Ready to Go! 🚀

Your mobile app and backend are now fully integrated.

1. Update `src/config.js` with your PC's IP
2. Run backend: `npm run dev`
3. Run mobile app: `npm start`
4. Start building your features!

Questions? Check `INTEGRATION_GUIDE.md` for detailed documentation.
