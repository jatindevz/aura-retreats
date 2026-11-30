import { useNavigation, useRoute } from '@react-navigation/native';
import React, { useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { v4 as uuidv4 } from 'uuid';
import { useAuthStore } from '../../store/authStore';
import { useBookingStore } from '../../store/bookingStore';
import { useResourceStore } from '../../store/resourceStore';
import { Colors } from '../../theme/colors';
import { formatCurrency } from '../../utils/format';

const CheckoutScreen = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const [name, setName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [loading, setLoading] = useState(false);
  const { itemType, itemId, startDate, endDate, guests = 1, total } = route.params;

  const submitPayment = async () => {
    if (!name || !cardNumber || !expiry || !cvv) return;
    setLoading(true);

    const resourceStore = useResourceStore.getState();
    const items = [
      ...resourceStore.rooms,
      ...resourceStore.treatments,
      ...resourceStore.experiences,
      ...resourceStore.restaurants,
    ] as any[];
    const item = items.find((i: any) => i.id === itemId);
    const bookingId = uuidv4();
    const user = useAuthStore.getState().user;
    const itemName = item?.name || 'Reservation';
    const bookingRow = {
      id: bookingId,
      user_id: user?.id ?? null,
      email: user?.email ?? null,
      full_name: (user?.user_metadata as any)?.full_name ?? null,
      item_type: itemType,
      item_id: itemId,
      item_name: itemName,
      start_date: startDate || null,
      end_date: endDate || null,
      time_slot: route.params.timeSlot || null,
      guests,
      total: total || 165000,
      status: 'Confirmed',
      created_at: new Date().toISOString(),
    };

    useBookingStore.getState().addBookingLocal(bookingRow);
    resourceStore.addBooking({
      id: bookingId,
      room_name: itemName,
      start_date: startDate || new Date().toISOString(),
      end_date: endDate || new Date().toISOString(),
      status: 'Confirmed',
      total: total || 165000,
    });

    setLoading(false);
    navigation.navigate('Confirmation', { bookingId });
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Payment</Text>
        <View style={styles.cardContainer}>
          <Text style={styles.cardTitle}>Pay with Card</Text>
          <Text style={styles.total}>Total: {total ? formatCurrency(total) : '¥165,000'}</Text>
        </View>
        <Text style={styles.sectionTitle}>Card Information</Text>
        <TextInput style={styles.input} placeholder="Name on Card" placeholderTextColor={Colors.white40} value={name} onChangeText={setName} />
        <TextInput style={styles.input} placeholder="Card Number" placeholderTextColor={Colors.white40} keyboardType="number-pad" value={cardNumber} onChangeText={setCardNumber} />
        <View style={styles.row}>
          <TextInput style={[styles.input, styles.rowInput]} placeholder="MM/YY" placeholderTextColor={Colors.white40} value={expiry} onChangeText={setExpiry} />
          <TextInput style={[styles.input, styles.rowInput]} placeholder="CVV" placeholderTextColor={Colors.white40} keyboardType="number-pad" secureTextEntry value={cvv} onChangeText={setCvv} />
        </View>
        <Text style={styles.sectionTitle}>Billing Address</Text>
        <View style={styles.addressBox}>
          <Text style={styles.addressText}>Aura Retreats</Text>
          <Text style={styles.addressText}>123 Zen Garden Street</Text>
          <Text style={styles.addressText}>Kyoto, Japan 604-8001</Text>
        </View>
        <View style={styles.securityBox}>
          <Text style={styles.securityText}>Your payment information is secure and encrypted</Text>
        </View>
      </ScrollView>
      <View style={styles.footer}>
        <TouchableOpacity style={[styles.button, loading && styles.disabledButton]} disabled={loading} onPress={submitPayment}>
          {loading ? <ActivityIndicator color={Colors.pureBlack} /> : <Text style={styles.buttonText}>Pay Now</Text>}
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.deepBlack },
  content: { padding: 24 },
  title: { color: Colors.ivory, fontSize: 28, fontWeight: '700', marginBottom: 24 },
  cardContainer: { backgroundColor: Colors.charcoal, borderRadius: 18, padding: 20, marginBottom: 24 },
  cardTitle: { color: Colors.ivory, fontSize: 16, fontWeight: '700' },
  total: { color: Colors.champagneGold, fontSize: 20, fontWeight: '700', marginTop: 12 },
  sectionTitle: { color: Colors.ivory, fontSize: 18, fontWeight: '700', marginBottom: 12 },
  input: { backgroundColor: Colors.charcoal, borderRadius: 16, padding: 16, color: Colors.ivory, marginBottom: 16 },
  row: { flexDirection: 'row', justifyContent: 'space-between', gap: 12 },
  rowInput: { flex: 1 },
  addressBox: { backgroundColor: Colors.charcoal, borderRadius: 16, padding: 16, marginBottom: 24 },
  addressText: { color: Colors.white80, fontSize: 14, lineHeight: 22 },
  securityBox: { backgroundColor: 'rgba(139,154,125,0.1)', borderRadius: 16, padding: 16, marginBottom: 24 },
  securityText: { color: Colors.sage, fontSize: 14 },
  footer: { padding: 24, borderTopWidth: 1, borderTopColor: Colors.white10, backgroundColor: Colors.deepBlack },
  button: { height: 56, borderRadius: 14, backgroundColor: Colors.champagneGold, justifyContent: 'center', alignItems: 'center' },
  buttonText: { color: Colors.pureBlack, fontSize: 16, fontWeight: '700' },
  disabledButton: { backgroundColor: Colors.white10 },
});

export default CheckoutScreen;
