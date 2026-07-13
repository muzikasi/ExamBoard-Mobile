import { useEffect, useState } from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { useAuth } from '../context/AuthContext.js'
import { ActivityIndicator, View } from 'react-native'

import LoginScreen from '../screens/LoginScreen.js'
import RegisterScreen from '../screens/RegisterScreen.js'
import VerifyEmailScreen from '../screens/VerifyEmailScreen.js'
import TabNavigator from './TabNavigator.js'
import MaterialDetailScreen from '../screens/MaterialDetailScreen.js'
import UploadScreen from '../screens/UploadScreen.js'
import ExamPracticeScreen from '../screens/ExamPracticeScreen.js'
import BooksScreen from '../screens/BooksScreen.js'
import SummaryScreen from '../screens/SummaryScreen.js'
import StudyTipsScreen from '../screens/StudyTipsScreen.js'
import EditProfileScreen from '../screens/EditProfileScreen.js'
import OnboardingScreen from '../screens/OnboardingScreen.js'

const Stack = createNativeStackNavigator()

export default function AppNavigator() {
  const { token, loading } = useAuth()
  const [showOnboarding, setShowOnboarding] = useState(null)

  useEffect(() => {
    if (loading) return

    const checkOnboarding = async () => {
      try {
        const completed = await AsyncStorage.getItem('onboardingComplete')
        setShowOnboarding(completed !== 'true')
      } catch (error) {
        console.error('Onboarding check failed:', error)
        setShowOnboarding(true)
      }
    }

    checkOnboarding()
  }, [loading])

  if (loading || showOnboarding === null) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#0f0f1e' }}>
        <ActivityIndicator size="large" color="#4a6cf7" />
      </View>
    )
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {showOnboarding ? (
          <Stack.Screen name="Onboarding">
            {(props) => <OnboardingScreen {...props} onComplete={() => setShowOnboarding(false)} />}
          </Stack.Screen>
        ) : !token ? (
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
            <Stack.Screen name="ExamPractice" component={ExamPracticeScreen} />
            <Stack.Screen name="Books" component={BooksScreen} />
            <Stack.Screen name="Summary" component={SummaryScreen} />
            <Stack.Screen name="StudyTips" component={StudyTipsScreen} />
            <Stack.Screen name="EditProfile" component={EditProfileScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  )
}