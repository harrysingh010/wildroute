import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../../../src/Screens/HomeScreen';
import BookingScreen1 from '../../Screens/BookingScreen1';
import BookingScreen2 from '../../Screens/bookingScreen2';
import BookingScreen3 from '../../Screens/bookingScreen3';
import SelectDate from '../../Screens/SelectDate';
import ConfirmBooking from '../../Screens/confirmbooking';
import PaymentScreen from '../../Screens/PaymentScreen';
import google from '../../Screens/google';
import sunny from '../../Screens/sunny';

const Stack = createNativeStackNavigator();

const HomeStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="BookingScreen1" component={BookingScreen1} />
      <Stack.Screen name="BookingScreen2" component={BookingScreen2} />
      <Stack.Screen name="BookingScreen3" component={BookingScreen3} />
      <Stack.Screen name="SelectDate" component={SelectDate} />
      <Stack.Screen name="ConfirmBooking" component={ConfirmBooking} />
      <Stack.Screen name="PaymentScreen" component={PaymentScreen} />
      <Stack.Screen name="google" component={google} />
      <Stack.Screen name="sunny" component={sunny} />

    </Stack.Navigator>
  );
};

export default HomeStack;