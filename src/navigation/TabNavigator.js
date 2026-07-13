import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { Text } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import HomeScreen from '../screens/HomeScreen.js'
import DashboardScreen from '../screens/DashboardScreen.js'
import MyUploadsScreen from '../screens/MyUploadsScreen.js'
import BookmarksScreen from '../screens/BookmarksScreen.js'
import BooksScreen from '../screens/BooksScreen.js'
import ExamPracticeScreen from '../screens/ExamPracticeScreen.js'
import ProfileScreen from '../screens/ProfileScreen.js'

const Tab = createBottomTabNavigator()

export default function TabNavigator() {
  const insets = useSafeAreaInsets()

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#1a1a2e',
          borderTopColor: '#333',
          height: 60 + insets.bottom,
          paddingBottom: insets.bottom + 8,
          paddingTop: 8,
        },
        tabBarActiveTintColor: '#4a6cf7',
        tabBarInactiveTintColor: '#888',
      }}
    >
        <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarLabel: 'Dashboard',
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 20, color }}>🏠</Text>
        }}
      />
      <Tab.Screen
        name="ExamPractice"
        component={ExamPracticeScreen}
        options={{
          tabBarLabel: 'Practice',
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 20, color }}>✏️</Text>
        }}
      />
      <Tab.Screen
        name="Dashboard"
        component={DashboardScreen}
        options={{
          tabBarLabel: 'Browse',
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 20, color }}>📚</Text>
        }}
      />
      <Tab.Screen
        name="Books"
        component={BooksScreen}
        options={{
          tabBarLabel: 'Books',
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 20, color }}>📖</Text>
        }}
      />
      <Tab.Screen
        name="MyUploads"
        component={MyUploadsScreen}
        options={{
          tabBarLabel: 'My Uploads',
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 20, color }}>📤</Text>
        }}
      />
      <Tab.Screen
        name="Bookmarks"
        component={BookmarksScreen}
        options={{
          tabBarLabel: 'Bookmarks',
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 20, color }}>🔖</Text>
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarLabel: 'Profile',
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 20, color }}>👤</Text>
        }}
      />
    </Tab.Navigator>
  )
}