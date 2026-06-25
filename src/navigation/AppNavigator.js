import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { useAuth } from '../context/AuthContext.js'
import { ActivityIndicator, View } from 'react-native'

import LoginScreen from '../screens/LoginScreen.js'
import RegisterScreen from '../screens/RegisterScreen.js'
import VerifyEmailScreen from '../screens/VerifyEmailScreen.js'
import TabNavigator from './TabNavigator.js'
import MaterialDetailScreen from '../screens/MaterialDetailScreen.js'
import UploadScreen from '../screens/UploadScreen.js'

const Stack = createNativeStackNavigator()

export default function AppNavigator() {
  const { token, loading } = useAuth()

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#0f0f1e' }}>
        <ActivityIndicator size="large" color="#4a6cf7" />
      </View>
    )
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!token ? (
          <>
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Register" component={RegisterScreen} />
            <Stack.Screen name="VerifyEmail" component={VerifyEmailScreen} />
          </>
        ) : (
          <>
            <Stack.Screen name="Main" component={TabNavigator} />
            <Stack.Screen name="MaterialDetail" component={MaterialDetailScreen} />
            <Stack.Screen name="Upload" component={UploadScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  )
}