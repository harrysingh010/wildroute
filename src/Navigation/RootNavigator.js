import React from 'react';
import MainTabNavigator from './MainTabNavigator';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SplashScreen from '../Screens/BeforeAuth/SplashScreen.js';
import LoginScreen from '../Screens/BeforeAuth/LoginScreen.js';
import ForgotPasswordScreen from '../Screens/BeforeAuth/ForgotPasswordScreen.js';
import OTPInputScreen from '../Screens/BeforeAuth/OTPInputScreen.js';
import SetNewPassword from '../Screens/BeforeAuth/SetNewPassword.js';
import SignUpScreen from '../Screens/BeforeAuth/SignupScreen.js';
import Onboarding1 from '../Screens/BeforeAuth/Onboarding1.js';
import Onboarding2 from '../Screens/BeforeAuth/Onboarding2.js';
import Onboarding3 from '../Screens/BeforeAuth/Onboarding3.js';
import ProfileSetup1 from '../Screens/BeforeAuth/ProfileSetup1.js';
import ProfileSetup2 from '../Screens/BeforeAuth/ProfileSetup2.js';
const Stack = createNativeStackNavigator();

const RootNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{
      headerShown: false
    }}>
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen name="Onboarding1" component={Onboarding1} />
      <Stack.Screen name="Onboarding2" component={Onboarding2} />
      <Stack.Screen name="Onboarding3" component={Onboarding3} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Forgot" component={ForgotPasswordScreen} />
      <Stack.Screen name="OTPInputScreen" component={OTPInputScreen} />
      <Stack.Screen name="SetNewPassword" component={SetNewPassword} />
      <Stack.Screen name="SignUp" component={SignUpScreen} />
      <Stack.Screen name="ProfileSetup1" component={ProfileSetup1} />
      <Stack.Screen name="ProfileSetup2" component={ProfileSetup2} />
      <Stack.Screen name="Main" component={MainTabNavigator} />
    </Stack.Navigator>
  );
};

export default RootNavigator;