import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { Text } from 'react-native'

import DashboardScreen from '../screens/DashboardScreen.js'
import MyUploadsScreen from '../screens/MyUploadsScreen.js'
import BookmarksScreen from '../screens/BookmarksScreen.js'
import ProfileScreen from '../screens/ProfileScreen.js'

const Tab = createBottomTabNavigator()

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#1a1a2e',
          borderTopColor: '#333',
          height: 60,
          paddingBottom: 8,
        },
        tabBarActiveTintColor: '#4a6cf7',
        tabBarInactiveTintColor: '#888',
      }}
    >
      <Tab.Screen
        name="Dashboard"
        component={DashboardScreen}
        options={{
          tabBarLabel: 'Browse',
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 20, color }}>📚</Text>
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