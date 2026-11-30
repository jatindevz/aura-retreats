import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useAuthStore } from '../../store/authStore';
import { Colors } from '../../theme/colors';

const ConfirmationScreen = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { bookingId } = route.params;
  const email = useAuthStore((state) => state.user?.email);

  return (
    <View style={styles.container}>
      <View style={styles.iconCircle}>
        <Text style={styles.icon}>✓</Text>
      </View>
      <Text style={styles.title}>Booking Confirmed</Text>
      <Text style={styles.subtitle}>Your reservation has been successfully completed</Text>
      <View style={styles.detailCard}>
        <View style={styles.detailRow}><Text style={styles.detailLabel}>Booking ID</Text><Text style={styles.detailValue}>{bookingId?.slice(0, 8).toUpperCase()}</Text></View>
        <View style={styles.divider} />
        <View style={styles.detailRow}><Text style={styles.detailLabel}>Status</Text><Text style={styles.detailValue}>Confirmed</Text></View>
        <View style={styles.divider} />
        <View style={styles.detailRow}><Text style={styles.detailLabel}>Confirmation sent to</Text><Text style={styles.detailValue}>{email ?? 'your@email.com'}</Text></View>
      </View>
      <View style={styles.infoBox}>
        <Text style={styles.infoText}>A confirmation email has been sent to your email address</Text>
      </View>
      <TouchableOpacity style={styles.button} onPress={() => navigation.reset({ index: 0, routes: [{ name: 'MainTabs' }] })}>
        <Text style={styles.buttonText}>Return to Home</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.link} onPress={() => navigation.navigate('Reservations')}>
        <Text style={styles.linkText}>View My Reservations</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.deepBlack, padding: 24, justifyContent: 'center' },
  iconCircle: { width: 100, height: 100, borderRadius: 50, backgroundColor: 'rgba(139,154,125,0.2)', justifyContent: 'center', alignItems: 'center', marginBottom: 32 },
  icon: { color: Colors.sage, fontSize: 48, fontWeight: '700' },
  title: { color: Colors.ivory, fontSize: 28, fontWeight: '700', textAlign: 'center', marginBottom: 12 },
  subtitle: { color: Colors.white60, fontSize: 15, textAlign: 'center', marginBottom: 24, lineHeight: 22 },
  detailCard: { backgroundColor: Colors.charcoal, borderRadius: 18, padding: 20, marginBottom: 16 },
  detailRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  detailLabel: { color: Colors.white60, fontSize: 14 },
  detailValue: { color: Colors.ivory, fontSize: 14, fontWeight: '700' },
  divider: { height: 1, backgroundColor: Colors.white10 },
  infoBox: { backgroundColor: 'rgba(212,175,55,0.1)', borderRadius: 16, padding: 16, marginBottom: 24 },
  infoText: { color: Colors.champagneGold, fontSize: 14, lineHeight: 20 },
  button: { height: 56, borderRadius: 14, backgroundColor: Colors.champagneGold, justifyContent: 'center', alignItems: 'center', marginBottom: 16 },
  buttonText: { color: Colors.pureBlack, fontSize: 16, fontWeight: '700' },
  link: { alignItems: 'center' },
  linkText: { color: Colors.white80, fontSize: 15 },
});

export default ConfirmationScreen;
