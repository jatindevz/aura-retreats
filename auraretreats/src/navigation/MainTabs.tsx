import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import type { ComponentProps } from 'react';
import HomeScreen from '../screens/Home/HomeScreen';
import RoomsScreen from '../screens/Rooms/RoomsScreen';
import DiningScreen from '../screens/Dining/DiningScreen';
import SpaScreen from '../screens/Spa/SpaScreen';
import ExperiencesScreen from '../screens/Experiences/ExperiencesScreen';
import ProfileScreen from '../screens/Profile/ProfileScreen';
import { Colors } from '../theme/colors';

type IoniconsName = ComponentProps<typeof Ionicons>['name'];

const Tab = createBottomTabNavigator();

const iconNames: Record<string, IoniconsName> = {
  Home: 'home-outline',
  Rooms: 'bed-outline',
  Dining: 'restaurant-outline',
  Spa: 'sparkles-outline',
  Experiences: 'compass-outline',
  Profile: 'person-outline',
};

const activeIconNames: Record<string, IoniconsName> = {
  Home: 'home',
  Rooms: 'bed',
  Dining: 'restaurant',
  Spa: 'sparkles',
  Experiences: 'compass',
  Profile: 'person',
};

const MainTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: Colors.deepBlack,
          borderTopColor: Colors.white10,
          height: 70,
          paddingBottom: 8,
        },
        tabBarActiveTintColor: Colors.champagneGold,
        tabBarInactiveTintColor: Colors.white60,
        tabBarIcon: ({ focused, color, size }) => {
          const name = focused ? activeIconNames[route.name] : iconNames[route.name];
          return <Ionicons name={name as IoniconsName} size={size} color={color} />;
        },
        tabBarLabelStyle: {
          fontSize: 12,
          marginBottom: 4,
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Rooms" component={RoomsScreen} />
      <Tab.Screen name="Dining" component={DiningScreen} />
      <Tab.Screen name="Spa" component={SpaScreen} />
      <Tab.Screen name="Experiences" component={ExperiencesScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

export default MainTabs;
