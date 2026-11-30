import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../theme/colors';

const OnboardingScreen = ({ navigation }: any) => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.hero}>
          <Text style={styles.title}>Discover Aura Retreats</Text>
          <Text style={styles.description}>
            A luxury wellness resort app designed for immersive stays, curated dining, tranquil spa treatments, and unforgettable experiences.
          </Text>
        </View>

        <View style={styles.actions}>
          <TouchableOpacity style={styles.primaryButton} onPress={() => navigation.navigate('Register')}>
            <Text style={styles.primaryButtonText}>Create Account</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.secondaryButton} onPress={() => navigation.navigate('Login')}>
            <Text style={styles.secondaryButtonText}>Sign In</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.deepBlack,
  },
  content: {
    padding: 24,
    flexGrow: 1,
    justifyContent: 'space-between',
  },
  hero: {
    marginTop: 48,
  },
  title: {
    color: Colors.ivory,
    fontSize: 42,
    lineHeight: 52,
    fontWeight: '700',
  },
  description: {
    color: Colors.white60,
    fontSize: 16,
    marginTop: 16,
    lineHeight: 24,
  },
  actions: {
    marginBottom: 40,
  },
  primaryButton: {
    backgroundColor: Colors.champagneGold,
    borderRadius: 12,
    paddingVertical: 18,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: Colors.pureBlack,
    fontWeight: '700',
    fontSize: 16,
  },
  secondaryButton: {
    marginTop: 16,
    borderWidth: 1,
    borderColor: Colors.white20,
    borderRadius: 12,
    paddingVertical: 18,
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: Colors.white80,
    fontSize: 16,
  },
});

export default OnboardingScreen;
