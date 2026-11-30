import React, { useEffect } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuthStore } from '../store/authStore';
import SplashScreen from '../screens/SplashScreen';
import OnboardingScreen from '../screens/OnboardingScreen';
import LoginScreen from '../screens/Auth/LoginScreen';
import RegisterScreen from '../screens/Auth/RegisterScreen';
import MainTabs from './MainTabs';
import RoomDetailScreen from '../screens/Rooms/RoomDetailScreen';
import RestaurantDetailScreen from '../screens/Dining/RestaurantDetailScreen';
import TreatmentDetailScreen from '../screens/Spa/TreatmentDetailScreen';
import ExperienceDetailScreen from '../screens/Experiences/ExperienceDetailScreen';
import BookingSummaryScreen from '../screens/Booking/BookingSummaryScreen';
import CheckoutScreen from '../screens/Booking/CheckoutScreen';
import ConfirmationScreen from '../screens/Booking/ConfirmationScreen';
import ProfileScreen from '../screens/Profile/ProfileScreen';
import EditProfileScreen from '../screens/Profile/EditProfileScreen';
import ReservationsScreen from '../screens/Profile/ReservationsScreen';
import SettingsScreen from '../screens/SettingsScreen';
import { Colors } from '../theme/colors';

export type RootStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  Login: undefined;
  Register: undefined;
  MainTabs: undefined;
  RoomDetail: { roomId: string };
  RestaurantDetail: { restaurantId: string };
  TreatmentDetail: { treatmentId: string };
  ExperienceDetail: { experienceId: string };
  BookingSummary: { itemType: 'room' | 'restaurant' | 'treatment' | 'experience'; itemId: string; startDate?: string; endDate?: string; timeSlot?: string; guests?: number };
  Checkout: { itemType: 'room' | 'restaurant' | 'treatment' | 'experience'; itemId: string; startDate?: string; endDate?: string; timeSlot?: string; guests?: number; total?: number };
  Confirmation: { bookingId: string };
  Profile: undefined;
  EditProfile: undefined;
  Reservations: undefined;
  Settings: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const pushedScreenOptions = {
  headerShown: true,
  title: '',
  headerStyle: { backgroundColor: Colors.deepBlack },
  headerTintColor: Colors.ivory,
  headerShadowVisible: false,
  headerBackButtonDisplayMode: 'minimal' as const,
};

export const RootNavigator = () => {
  const initializeAuth = useAuthStore((state) => state.initializeAuth);

  useEffect(() => {
    initializeAuth();
  }, [initializeAuth]);

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
      <Stack.Screen name="MainTabs" component={MainTabs} />
      <Stack.Screen name="RoomDetail" component={RoomDetailScreen} options={pushedScreenOptions} />
      <Stack.Screen name="RestaurantDetail" component={RestaurantDetailScreen} options={pushedScreenOptions} />
      <Stack.Screen name="TreatmentDetail" component={TreatmentDetailScreen} options={pushedScreenOptions} />
      <Stack.Screen name="ExperienceDetail" component={ExperienceDetailScreen} options={pushedScreenOptions} />
      <Stack.Screen name="BookingSummary" component={BookingSummaryScreen} options={pushedScreenOptions} />
      <Stack.Screen name="Checkout" component={CheckoutScreen} options={pushedScreenOptions} />
      <Stack.Screen name="Confirmation" component={ConfirmationScreen} />
      <Stack.Screen name="Profile" component={ProfileScreen} />
      <Stack.Screen name="EditProfile" component={EditProfileScreen} options={pushedScreenOptions} />
      <Stack.Screen name="Reservations" component={ReservationsScreen} options={pushedScreenOptions} />
      <Stack.Screen name="Settings" component={SettingsScreen} options={pushedScreenOptions} />
    </Stack.Navigator>
  );
};
