import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import OnboardingScreen from '../screens/auth/OnboardingScreen';
import TermsScreen from '../screens/auth/TermsScreen';
import PreSignInScreen from '../screens/auth/PreSignInScreen';
import SignUpScreen from '../screens/auth/SignUpScreen';
import VerifyAccountScreen from '../screens/auth/VerifyAccountScreen';
import VerifyPhoneScreen from '../screens/auth/VerifyPhoneScreen';
import VerifyEmailScreen from '../screens/auth/VerifyEmailScreen';
import SignInScreen from '../screens/auth/SignInScreen';
import ForgetPassword from '../screens/auth/ForgetPassword';
import SignUpOnboarding from '../screens/auth/SignUpOnboarding';
import DashboardStack from './DashboardStack';

const Stack = createNativeStackNavigator();

export default function AuthNavigator() {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="Login" component={OnboardingScreen} />
      <Stack.Screen name="TermsScreen" component={TermsScreen} />
      <Stack.Screen name="PreSignInScreen" component={PreSignInScreen} />
      <Stack.Screen name="SignUpScreen" component={SignUpScreen} />
      <Stack.Screen
        name="VerifyAccountScreen"
        component={VerifyAccountScreen}
      />
      <Stack.Screen name="VerifyPhoneScreen" component={VerifyPhoneScreen} />
      <Stack.Screen name="VerifyEmailScreen" component={VerifyEmailScreen} />
      <Stack.Screen name="SignInScreen" component={SignInScreen} />
      <Stack.Screen name="ForgetPassword" component={ForgetPassword} />
      <Stack.Screen name="SignUpOnboarding" component={SignUpOnboarding} />
      <Stack.Screen name="Dashboard" component={DashboardStack} />
    </Stack.Navigator>
  );
}
