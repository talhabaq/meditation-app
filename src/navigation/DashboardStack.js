import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import BottomTabNavigator from './BottomTabNavigator';
import MyAccountScreen from '../screens/dashboard/MyAccountScreen';
import NotificationsScreen from '../screens/dashboard/NotificationsScreen';
import GoalsAndProgramsScreen from '../screens/dashboard/GoalsAndProgramsScreen';
import GoalSetupScreen from '../screens/dashboard/GoalSetupScreen';
import SubscriptionScreen from '../screens/dashboard/SubscriptionScreen';
import TermsAndConditionsScreen from '../screens/dashboard/TermsAndConditionsScreen';
import LogoutPopupScreen from '../screens/dashboard/LogoutPopupScreen';

const Stack = createNativeStackNavigator();

export default function DashboardStack() {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="MainTabs" component={BottomTabNavigator} />
      <Stack.Screen name="MyAccountScreen" component={MyAccountScreen} />
      <Stack.Screen
        name="NotificationsScreen"
        component={NotificationsScreen}
      />
      <Stack.Screen
        name="GoalsAndProgramsScreen"
        component={GoalsAndProgramsScreen}
      />
      <Stack.Screen name="GoalSetupScreen" component={GoalSetupScreen} />
      <Stack.Screen name="SubscriptionScreen" component={SubscriptionScreen} />
      <Stack.Screen
        name="TermsAndConditionsScreen"
        component={TermsAndConditionsScreen}
      />
      <Stack.Screen
        name="LogoutPopupScreen"
        component={LogoutPopupScreen}
        options={{presentation: 'transparentModal', headerShown: false}}
      />
    </Stack.Navigator>
  );
}
