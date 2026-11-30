import { useNavigation, useRoute } from '@react-navigation/native';
import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useResourceStore } from '../../store/resourceStore';
import { Colors } from '../../theme/colors';
import { formatCurrency, formatDate } from '../../utils/format';

const BookingSummaryScreen = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { itemType, itemId, startDate, endDate, timeSlot, guests = 1 } = route.params;
  const room = useResourceStore((state) => state.getRoomById(itemId));
  const restaurant = useResourceStore((state) => state.getRestaurantById(itemId));
  const treatment = useResourceStore((state) => state.getTreatmentById(itemId));
  const experience = useResourceStore((state) => state.getExperienceById(itemId));

  const item = useMemo(() => {
    if (itemType === 'room') return room;
    if (itemType === 'restaurant') return restaurant;
    if (itemType === 'treatment') return treatment;
    if (itemType === 'experience') return experience;
    return null;
  }, [itemType, room, restaurant, treatment, experience]);

  const title = item?.name ?? 'Reservation';
  const price = useMemo(() => {
    if (itemType === 'room' && room && startDate && endDate) {
      const start = new Date(startDate);
      const end = new Date(endDate);
      const nights = Math.max(1, Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)));
      return room.price * nights;
    }
    if (itemType === 'treatment' && treatment) return treatment.price;
    if (itemType === 'experience' && experience) return experience.price * guests;
    if (itemType === 'restaurant') return 25000;
    return 0;
  }, [itemType, room, treatment, experience, startDate, endDate, guests]);

  const serviceFee = Math.round(price * 0.1);
  const total = price + serviceFee;

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Booking Summary</Text>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>{title}</Text>
          {itemType === 'room' && startDate && endDate ? (
            <Text style={styles.cardSubtitle}>{formatDate(startDate)} - {formatDate(endDate)}</Text>
          ) : null}
          {itemType === 'treatment' && timeSlot ? (
            <Text style={styles.cardSubtitle}>Time: {timeSlot}</Text>
          ) : null}
          {itemType !== 'room' ? <Text style={styles.cardSubtitle}>{itemType === 'restaurant' ? 'Dining Reservation' : 'Experience Booking'}</Text> : null}
          <Text style={styles.detailText}>Guests: {guests}</Text>
        </View>
        <Text style={styles.sectionTitle}>Price Details</Text>
        <View style={styles.priceCard}>
          <View style={styles.priceRow}><Text style={styles.priceLabel}>Subtotal</Text><Text style={styles.priceValue}>{formatCurrency(price)}</Text></View>
          <View style={styles.divider} />
          <View style={styles.priceRow}><Text style={styles.priceLabel}>Service Fee (10%)</Text><Text style={styles.priceValue}>{formatCurrency(serviceFee)}</Text></View>
          <View style={styles.divider} />
          <View style={styles.priceRow}><Text style={[styles.priceLabel, styles.totalLabel]}>Total</Text><Text style={[styles.priceValue, styles.totalValue]}>{formatCurrency(total)}</Text></View>
        </View>
        <Text style={styles.sectionTitle}>Important Information</Text>
        <View style={styles.infoCard}>
          <Text style={styles.infoItem}>• Free cancellation up to 48 hours before</Text>
          <Text style={styles.infoItem}>• Check-in from 3:00 PM</Text>
          <Text style={styles.infoItem}>• No pets allowed</Text>
        </View>
      </ScrollView>
      <View style={styles.footer}>
        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Checkout', { itemType, itemId, startDate, endDate, timeSlot, guests, total })}>
          <Text style={styles.buttonText}>Proceed to Checkout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.deepBlack },
  content: { padding: 24 },
  title: { color: Colors.ivory, fontSize: 28, fontWeight: '700', marginBottom: 24 },
  card: { backgroundColor: Colors.charcoal, borderRadius: 18, padding: 20, marginBottom: 24 },
  cardTitle: { color: Colors.ivory, fontSize: 20, fontWeight: '700', marginBottom: 8 },
  cardSubtitle: { color: Colors.white60, fontSize: 14, marginBottom: 4 },
  detailText: { color: Colors.white80, fontSize: 14, marginTop: 8 },
  sectionTitle: { color: Colors.ivory, fontSize: 18, fontWeight: '700', marginBottom: 12 },
  priceCard: { backgroundColor: Colors.charcoal, borderRadius: 18, padding: 20, marginBottom: 24 },
  priceRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  priceLabel: { color: Colors.white80, fontSize: 15 },
  priceValue: { color: Colors.white80, fontSize: 15, fontWeight: '700' },
  totalLabel: { fontSize: 16 },
  totalValue: { color: Colors.champagneGold, fontSize: 16 },
  divider: { height: 1, backgroundColor: Colors.white10, marginVertical: 10 },
  infoCard: { backgroundColor: Colors.charcoal, borderRadius: 18, padding: 20, marginBottom: 24 },
  infoItem: { color: Colors.white60, fontSize: 14, marginBottom: 12 },
  footer: { padding: 24, borderTopWidth: 1, borderTopColor: Colors.white10, backgroundColor: Colors.deepBlack },
  button: { backgroundColor: Colors.champagneGold, borderRadius: 14, height: 56, justifyContent: 'center', alignItems: 'center' },
  buttonText: { color: Colors.pureBlack, fontSize: 16, fontWeight: '700' },
});

export default BookingSummaryScreen;
