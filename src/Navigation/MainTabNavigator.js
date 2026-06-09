import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from 'react-native-vector-icons/Ionicons';

import HomeStack from './Stack/HomeStack';
import ChatStack from './Stack/ChatStack';
import SavedStack from './Stack/SavedStack';
import ProfileStack from './Stack/ProfileStack';

const Tab = createBottomTabNavigator();

const MainTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'HomeStack') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'ChatStack') {
            iconName = focused ? 'chatbubbles' : 'chatbubbles-outline';
          } else if (route.name === 'SavedStack') {
            iconName = focused ? 'bookmark' : 'bookmark-outline';
          } else if (route.name === 'ProfileStack') {
            iconName = focused ? 'person' : 'person-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#007BFF',
        tabBarInactiveTintColor: 'gray',
      })}
    >
      <Tab.Screen name="HomeStack" options={{ title: 'Home' }} component={HomeStack} />
      <Tab.Screen name="ChatStack" options={{ title: 'Chat' }} component={ChatStack} />
      <Tab.Screen name="SavedStack" options={{ title: 'Saved' }} component={SavedStack} />
      <Tab.Screen name="ProfileStack" options={{ title: 'Profile' }} component={ProfileStack} />
    </Tab.Navigator>
  );
};

export default MainTabNavigator;