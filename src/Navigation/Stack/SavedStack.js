import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SavedScreen from '../../Screens/SavedScreen';

const Stack = createNativeStackNavigator();

const SavedStack = () => {
  return (
    <Stack.Navigator screenOptions={{
      headerShown: false
    }}>
      <Stack.Screen name="Saved" component={SavedScreen} />
    </Stack.Navigator>
  );
};

export default SavedStack;