import React, { useEffect, useMemo, useState } from 'react';
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useBookingStore } from '../../store/bookingStore';
import { Colors } from '../../theme/colors';
import { formatDate } from '../../utils/format';

const ReservationsScreen = () => {
  const [tab, setTab] = useState<'upcoming' | 'past'>('upcoming');
  const bookings = useBookingStore((state) => state.bookings);
  const loadBookings = useBookingStore((state) => state.loadBookings);

  useEffect(() => {
    loadBookings();
  }, [loadBookings]);

  const filteredBookings = useMemo(() => {
    const today = new Date().toISOString().slice(0, 10);
    return bookings.filter((booking) => {
      const startDate = booking.start_date?.slice(0, 10) ?? '';
      return tab === 'upcoming' ? startDate >= today : startDate < today;
    });
  }, [bookings, tab]);

  return (
    <View style={styles.container}>
      <View style={styles.tabBar}>
        <TouchableOpacity style={[styles.tabItem, tab === 'upcoming' && styles.activeTab]} onPress={() => setTab('upcoming')}>
          <Text style={[styles.tabText, tab === 'upcoming' && styles.activeTabText]}>Upcoming</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.tabItem, tab === 'past' && styles.activeTab]} onPress={() => setTab('past')}>
          <Text style={[styles.tabText, tab === 'past' && styles.activeTabText]}>Past</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={filteredBookings}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={() => (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>{tab === 'upcoming' ? 'No upcoming reservations' : 'No past reservations'}</Text>
          </View>
        )}
        renderItem={({ item }) => (
          <View style={[styles.card, tab === 'upcoming' ? styles.upcomingCard : null]}>
            <Image source={{ uri: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=200&q=80' }} style={styles.image} />
            <View style={styles.cardBody}>
              <Text style={styles.title}>{item.item_name}</Text>
              <Text style={styles.subtitle}>{formatDate(item.start_date)}{item.time_slot ? ` • ${item.time_slot}` : ''}</Text>
              <View style={styles.statusBadge}> 
                <Text style={[styles.statusText, tab === 'upcoming' ? styles.statusConfirmed : null]}>{item.status}</Text>
              </View>
            </View>
            <Text style={styles.amount}>¥{item.total}</Text>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.deepBlack },
  tabBar: { flexDirection: 'row', margin: 24, backgroundColor: Colors.charcoal, borderRadius: 16, overflow: 'hidden' },
  tabItem: { flex: 1, paddingVertical: 14, alignItems: 'center' },
  activeTab: { backgroundColor: Colors.champagneGold },
  tabText: { color: Colors.white60, fontSize: 15, fontWeight: '600' },
  activeTabText: { color: Colors.pureBlack },
  list: { paddingHorizontal: 24, paddingBottom: 24 },
  card: { flexDirection: 'row', backgroundColor: Colors.charcoal, borderRadius: 18, padding: 16, marginBottom: 16, alignItems: 'center' },
  upcomingCard: { borderWidth: 1, borderColor: 'rgba(212,175,55,0.2)' },
  image: { width: 80, height: 80, borderRadius: 14, marginRight: 16 },
  cardBody: { flex: 1 },
  title: { color: Colors.ivory, fontSize: 16, fontWeight: '700' },
  subtitle: { color: Colors.white60, fontSize: 13, marginVertical: 6 },
  statusBadge: { backgroundColor: 'rgba(212,175,55,0.18)', borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4, alignSelf: 'flex-start' },
  statusText: { color: Colors.champagneGold, fontSize: 12, fontWeight: '700' },
  statusConfirmed: { color: Colors.sage },
  amount: { color: Colors.champagneGold, fontSize: 15, fontWeight: '700' },
  emptyState: { padding: 32, alignItems: 'center' },
  emptyText: { color: Colors.white60, fontSize: 15 },
});

export default ReservationsScreen;
