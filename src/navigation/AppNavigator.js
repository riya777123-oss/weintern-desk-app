import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text } from 'react-native';

import SplashScreen from '../features/splash/SplashScreen';
import LoginScreen from '../features/auth/LoginScreen';
import HomeScreen from '../features/dashboard/HomeScreen';
import { COLORS } from '../core/constants';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Placeholder screens for tab navigation structure
const TasksScreen = () => (
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: COLORS.background }}>
    <Text style={{ fontSize: 18, color: COLORS.textPrimary }}>Tasks Overview Component</Text>
  </View>
);

const SubmissionsScreen = () => (
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: COLORS.background }}>
    <Text style={{ fontSize: 18, color: COLORS.textPrimary }}>Submissions History Component</Text>
  </View>
);

// 1. Task 2: Bottom Navigation Bar with State Restoration[cite: 1, 4]
function BottomTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: COLORS.secondary,
        tabBarInactiveTintColor: COLORS.textSecondary,
        tabBarStyle: { backgroundColor: COLORS.surface, height: 60, paddingBottom: 8 },
      }}
    >
      <Tab.Screen 
        name="Dashboard" 
        component={HomeScreen} 
        options={{ tabBarIcon: () => <Text>🏠</Text> }}
      />
      <Tab.Screen 
        name="Tasks" 
        component={TasksScreen} 
        options={{ tabBarIcon: () => <Text>📋</Text> }}
      />
      <Tab.Screen 
        name="Submissions" 
        component={SubmissionsScreen} 
        options={{ tabBarIcon: () => <Text>📤</Text> }}
      />
    </Tab.Navigator>
  );
}

// 2. Main Switch Stack for App Transitions[cite: 1, 4]
export default function AppNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Home" component={BottomTabNavigator} /> 
    </Stack.Navigator>
  );
}