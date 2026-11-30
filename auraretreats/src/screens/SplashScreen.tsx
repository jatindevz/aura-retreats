import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuthStore } from '../store/authStore';
import { Colors } from '../theme/colors';

const SplashScreen = ({ navigation }: any) => {
  const initialized = useAuthStore((state) => state.initialized);

  useEffect(() => {
    // Wait for the stored session to be restored before deciding where to go,
    // otherwise returning users see onboarding before auth resolves. The longer
    // fallback makes sure the splash never hangs if the auth check stalls.
    const timeout = setTimeout(
      () => {
        const { user } = useAuthStore.getState();
        navigation.replace(user ? 'MainTabs' : 'Onboarding');
      },
      initialized ? 1200 : 4000
    );

    return () => clearTimeout(timeout);
  }, [navigation, initialized]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>AURA</Text>
        <Text style={styles.subtitle}>RETREATS</Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.deepBlack,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    color: Colors.ivory,
    fontSize: 56,
    letterSpacing: 12,
    fontWeight: '300',
  },
  subtitle: {
    color: Colors.white60,
    fontSize: 18,
    letterSpacing: 8,
    marginTop: 16,
  },
});

export default SplashScreen;
