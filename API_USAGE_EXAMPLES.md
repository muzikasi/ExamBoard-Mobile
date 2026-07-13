## 🔧 Quick Reference - Using Backend APIs in Your Screens

### Example 1: Login User

```javascript
import { loginUser } from '../api/auth'
import AsyncStorage from '@react-native-async-storage/async-storage'

const handleLogin = async (email, password) => {
  try {
    const response = await loginUser({ email, password })
    
    // Token is automatically saved by your AuthContext
    // response will contain: { token, user: { ... } }
    
    console.log('Login successful!', response.user)
    // Navigate to home screen
  } catch (error) {
    console.error('Login failed:', error.message)
    Alert.alert('Error', error.response?.data?.message || 'Login failed')
  }
}
```

### Example 2: Get All Materials

```javascript
import { getMaterials } from '../api/materials'
import { useEffect, useState } from 'react'

export default function MaterialsScreen() {
  const [materials, setMaterials] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchMaterials = async () => {
      try {
        const data = await getMaterials()
        setMaterials(data) // or data.materials depending on response structure
      } catch (error) {
        console.error('Failed to fetch materials:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchMaterials()
  }, [])

  return (
    // Render materials...
  )
}
```

### Example 3: Get Single Material

```javascript
import { getMaterial } from '../api/materials'

const handleViewMaterial = async (materialId) => {
  try {
    const material = await getMaterial(materialId)
    console.log('Material:', material)
    // Navigate to detail screen with material data
  } catch (error) {
    Alert.alert('Error', 'Failed to load material')
  }
}
```

### Example 4: Add Bookmark (Protected)

```javascript
import { addBookmark } from '../api/bookmarks'

const handleAddBookmark = async (materialId) => {
  try {
    const result = await addBookmark(materialId)
    Alert.alert('Success', 'Added to bookmarks!')
  } catch (error) {
    // Error will include status 401 if not authenticated
    Alert.alert('Error', error.response?.data?.message || 'Failed to add bookmark')
  }
}
```

### Example 5: Get Books with Filters

```javascript
import { getBooks } from '../api/books'

const handleGetBooks = async (searchQuery) => {
  try {
    // Pass query parameters
    const data = await getBooks({
      search: searchQuery,
      category: 'mathematics',
      page: 1,
      limit: 10
    })
    console.log('Books:', data)
  } catch (error) {
    console.error('Failed to get books:', error)
  }
}
```

### Example 6: Create Material (File Upload)

```javascript
import { createMaterial } from '../api/materials'
import * as DocumentPicker from 'expo-document-picker'

const handleUploadMaterial = async () => {
  try {
    // Pick a file
    const result = await DocumentPicker.getDocumentAsync({
      type: 'application/pdf'
    })

    if (result.canceled) return

    // Create form data
    const formData = new FormData()
    formData.append('title', 'My Material Title')
    formData.append('description', 'Description here')
    formData.append('category', 'Mathematics')
    
    // Add file
    formData.append('file', {
      uri: result.assets[0].uri,
      type: 'application/pdf',
      name: result.assets[0].name
    })

    // Upload
    const response = await createMaterial(formData)
    Alert.alert('Success', 'Material uploaded!')
  } catch (error) {
    Alert.alert('Error', 'Upload failed')
  }
}
```

### Example 7: Get Exam Questions

```javascript
import { getExamQuestions } from '../api/examQuestions'

const fetchExamQuestions = async () => {
  try {
    const response = await getExamQuestions({
      category: 'Science',
      difficulty: 'Medium',
      page: 1
    })
    console.log('Questions:', response)
  } catch (error) {
    console.error('Failed to fetch exam questions:', error)
  }
}
```

### Example 8: Get Practice Sets

```javascript
import { getPracticeSets } from '../api/practiceSets'

const fetchPracticeSets = async () => {
  try {
    const data = await getPracticeSets({
      subject: 'Math',
      level: 'Intermediate'
    })
    console.log('Practice Sets:', data)
  } catch (error) {
    console.error('Failed to fetch practice sets:', error)
  }
}
```

### Example 9: Error Handling Pattern

```javascript
import { someAPIFunction } from '../api/someModule'
import { Alert } from 'react-native'

const handleOperation = async () => {
  try {
    const result = await someAPIFunction()
    // Success
  } catch (error) {
    // Error has this structure:
    // error.response?.status - HTTP status code
    // error.response?.data?.message - Server error message
    // error.message - Error message

    if (error.response?.status === 401) {
      Alert.alert('Error', 'Please login again')
      // Navigate to login
    } else if (error.response?.status === 403) {
      Alert.alert('Error', 'You do not have permission')
    } else if (error.response?.status === 404) {
      Alert.alert('Error', 'Resource not found')
    } else if (error.response?.status === 500) {
      Alert.alert('Error', 'Server error. Please try again later')
    } else {
      Alert.alert('Error', error.response?.data?.message || error.message)
    }
  }
}
```

### Example 10: Authentication Context Integration

```javascript
import { useContext } from 'react'
import { AuthContext } from '../context/AuthContext'
import { loginUser } from '../api/auth'

export default function LoginScreen() {
  const { login } = useContext(AuthContext) // from your AuthContext

  const handleLogin = async (email, password) => {
    try {
      const response = await loginUser({ email, password })
      
      // Save token using AuthContext method
      await login(response.token, response.user)
      
      // Navigate to home
    } catch (error) {
      Alert.alert('Login Error', error.response?.data?.message)
    }
  }

  return (
    // Your login form...
  )
}
```

## Common Response Structures

### Successful Response
```javascript
{
  status: 200,
  message: "Success",
  data: {
    // ... actual data
  }
}
```

### Error Response
```javascript
{
  status: 400,
  message: "Validation error",
  errors: [
    { field: "email", message: "Invalid email" }
  ]
}
```

### Authentication Response
```javascript
{
  status: 200,
  message: "Login successful",
  token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  user: {
    id: "user_id",
    email: "user@example.com",
    name: "User Name",
    role: "user" // or "admin"
  }
}
```

## Tips & Best Practices

1. **Always use try-catch** when calling API functions
2. **Show loading states** while API calls are in progress
3. **Handle 401 errors** by redirecting to login screen
4. **Store tokens securely** in AsyncStorage (already handled by axios interceptor)
5. **Test APIs** before integrating into complex screens
6. **Use proper TypeScript types** if you migrate to TypeScript
7. **Add timeouts** for long-running requests if needed
8. **Cache responses** locally when appropriate (using Redux, Context, or AsyncStorage)

## Debugging Tips

```javascript
// Enable axios request/response logging:
import axios from './src/api/axios.js'

axios.interceptors.request.use(request => {
  console.log('Request:', request)
  return request
})

axios.interceptors.response.use(response => {
  console.log('Response:', response)
  return response
}, error => {
  console.log('Error:', error)
  return Promise.reject(error)
})
```

---

For more detailed information, see `INTEGRATION_GUIDE.md`
