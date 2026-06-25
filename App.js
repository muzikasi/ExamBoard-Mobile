import { AuthProvider } from './src/context/AuthContext.js'
import AppNavigator from './src/navigation/AppNavigator.js'

export default function App() {
  return (
    <AuthProvider>
      <AppNavigator />
    </AuthProvider>
  )
}