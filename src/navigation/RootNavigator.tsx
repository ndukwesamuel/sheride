import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuthStore } from '../store/authStore';
import AuthNavigator   from './AuthNavigator';
import RiderNavigator  from './RiderNavigator';
import DriverNavigator from './DriverNavigator';

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  const { isLoggedIn, userMode } = useAuthStore();
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false, animation: 'fade' }}>
        {!isLoggedIn
          ? <Stack.Screen name="Auth"   component={AuthNavigator}   />
          : userMode === 'driver'
          ? <Stack.Screen name="Driver" component={DriverNavigator} />
          : <Stack.Screen name="Rider"  component={RiderNavigator}  />
        }
      </Stack.Navigator>
    </NavigationContainer>
  );
}