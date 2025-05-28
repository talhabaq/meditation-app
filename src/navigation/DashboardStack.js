import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import BottomTabNavigator from './BottomTabNavigator';

const Stack = createNativeStackNavigator();

export default function DashboardStack() {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      {/* Bottom tabs inside dashboard */}
      <Stack.Screen name="MainTabs" component={BottomTabNavigator} />

      {/* Extra screens (not in tabs) */}
    </Stack.Navigator>
  );
}
