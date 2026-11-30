import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Toast from 'react-native-toast-message';
import { useAuthStore } from '../../store/authStore';
import { Colors } from '../../theme/colors';

const LoginScreen = ({ navigation }: any) => {
  const signIn = useAuthStore((state) => state.signIn);
  const loading = useAuthStore((state) => state.loading);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async () => {
    if (!email || !password) {
      Toast.show({ type: 'error', text1: 'Missing Fields', text2: 'Please fill all fields' });
      return;
    }

    try {
      await signIn(email.trim(), password);
      navigation.reset({ index: 0, routes: [{ name: 'MainTabs' }] });
    } catch (err: any) {
      Toast.show({ type: 'error', text1: 'Login failed', text2: err.message || 'Login failed' });
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.brand}>AURA</Text>
        <Text style={styles.subtitle}>Welcome back</Text>

        <View style={styles.form}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            placeholder="your@email.com"
            placeholderTextColor={Colors.white40}
          />

          <Text style={styles.label}>Password</Text>
          <TextInput
            style={styles.input}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            placeholder="••••••••"
            placeholderTextColor={Colors.white40}
          />

          {/* Toast handles errors globally */}

          <TouchableOpacity style={styles.submitButton} onPress={handleSubmit} disabled={loading}>
            {loading ? <ActivityIndicator color={Colors.pureBlack} /> : <Text style={styles.submitText}>Sign In</Text>}
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigation.navigate('Register')} style={styles.switchLink}>
            <Text style={styles.switchText}>Don’t have an account? <Text style={styles.linkText}>Sign up</Text></Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.deepBlack },
  content: { padding: 24, flexGrow: 1 },
  brand: { color: Colors.ivory, fontSize: 42, fontWeight: '700', letterSpacing: 8, textAlign: 'center', marginTop: 48 },
  subtitle: { color: Colors.white60, fontSize: 16, textAlign: 'center', marginTop: 8 },
  form: { marginTop: 48 },
  label: { color: Colors.ivory, fontSize: 14, marginBottom: 8, fontWeight: '600' },
  input: {
    backgroundColor: Colors.charcoal,
    color: Colors.ivory,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 20,
  },
  submitButton: {
    backgroundColor: Colors.champagneGold,
    borderRadius: 14,
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
  },
  submitText: { color: Colors.pureBlack, fontSize: 16, fontWeight: '700' },
  switchLink: { marginTop: 20, alignItems: 'center' },
  switchText: { color: Colors.white60 },
  linkText: { color: Colors.champagneGold, fontWeight: '700' },
  errorText: { color: Colors.error, marginTop: 8 },
});

export default LoginScreen;
