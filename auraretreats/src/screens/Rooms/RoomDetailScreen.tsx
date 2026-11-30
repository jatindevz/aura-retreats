import { useNavigation, useRoute } from '@react-navigation/native';
import React, { useEffect, useMemo, useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useBookingStore } from '../../store/bookingStore';
import { useResourceStore } from '../../store/resourceStore';
import { Colors } from '../../theme/colors';
import { formatCurrency } from '../../utils/format';

const days = Array.from({ length: 10 }).map((_, index) => {
  const item = new Date();
  item.setDate(item.getDate() + index + 1);
  return item;
});

const RoomDetailScreen = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { roomId } = route.params;
  const room = useResourceStore((state) => state.getRoomById(roomId));
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [guests, setGuests] = useState(1);
  const loadBookings = useBookingStore((state) => state.loadBookings);
  const isRoomDateBlocked = useBookingStore((state) => state.isRoomDateBlocked);
  const hasRoomRangeConflict = useBookingStore((state) => state.hasRoomRangeConflict);

  useEffect(() => {
    loadBookings();
  }, [loadBookings]);

  const dateConflict = useMemo(() => {
    if (!startDate || !endDate) return false;
    return hasRoomRangeConflict(roomId, startDate, endDate);
  }, [hasRoomRangeConflict, roomId, startDate, endDate]);

  const nights = useMemo(() => {
    if (!startDate || !endDate) return 1;
    const diff = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 1;
  }, [startDate, endDate]);

  const handleBook = () => {
    if (!startDate || !endDate) return;
    navigation.navigate('BookingSummary', {
      itemType: 'room',
      itemId: roomId,
      startDate: startDate.toISOString(),
      endDate: endDate.toISOString(),
      guests,
    });
  };

  if (!room) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>Room not found.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Image source={{ uri: room.image }} style={styles.image} />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.headerRow}>
          <Text style={styles.title}>{room.name}</Text>
          <Text style={styles.price}>{formatCurrency(room.price)}</Text>
        </View>
        <Text style={styles.subtitle}>{room.size}m² • Up to {room.occupancy} guests</Text>
        <Text style={styles.description}>{room.description}</Text>
        <Text style={styles.sectionTitle}>Amenities</Text>
        <View style={styles.wrap}> 
          {room.amenities.map((amenity) => (
            <View key={amenity} style={styles.tag}>
              <Text style={styles.tagText}>{amenity}</Text>
            </View>
          ))}
        </View>
        <Text style={styles.sectionTitle}>Select Dates</Text>
        <View style={styles.dateRow}>
          <View style={styles.dateBox}>
            <Text style={styles.dateLabel}>Check-in</Text>
            <Text style={styles.dateValue}>{startDate ? startDate.toDateString() : 'Choose'}</Text>
          </View>
          <View style={styles.dateBox}>
            <Text style={styles.dateLabel}>Check-out</Text>
            <Text style={styles.dateValue}>{endDate ? endDate.toDateString() : 'Choose'}</Text>
          </View>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.datePickerRow}>
          {days.map((date) => {
            const selected = startDate?.toDateString() === date.toDateString() || endDate?.toDateString() === date.toDateString();
            const blocked = isRoomDateBlocked(roomId, date);
            return (
              <TouchableOpacity
                key={date.toISOString()}
                style={[
                  styles.dateChip,
                  selected ? styles.dateChipSelected : null,
                  blocked ? styles.disabledSlot : null,
                ]}
                onPress={() => {
                  if (blocked) return;
                  if (!startDate || (startDate && endDate)) {
                    setStartDate(date);
                    setEndDate(null);
                    return;
                  }
                  if (date > startDate) {
                    setEndDate(date);
                  } else {
                    setStartDate(date);
                  }
                }}
                disabled={blocked}
              >
                <Text
                  style={[
                    styles.dateChipText,
                    selected ? { color: Colors.pureBlack } : null,
                    blocked ? styles.disabledSlotText : null,
                  ]}
                >
                  {date.toLocaleDateString('en-US', { weekday: 'short' })}
                </Text>
                <Text
                  style={[
                    styles.dateChipText,
                    selected ? { color: Colors.pureBlack } : null,
                    blocked ? styles.disabledSlotText : null,
                  ]}
                >
                  {date.getDate()}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
        <View style={styles.guestsRow}>
          <Text style={styles.sectionTitle}>Guests</Text>
          <View style={styles.guestControls}>
            <TouchableOpacity onPress={() => setGuests(Math.max(1, guests - 1))} style={styles.guestButton}>
              <Text style={styles.guestButtonText}>-</Text>
            </TouchableOpacity>
            <Text style={styles.guestCount}>{guests}</Text>
            <TouchableOpacity onPress={() => setGuests(Math.min(room.occupancy, guests + 1))} style={styles.guestButton}>
              <Text style={styles.guestButtonText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
      <View style={styles.footer}>
        <Text style={styles.totalText}>Total: {formatCurrency(room.price * nights)}</Text>
        {dateConflict ? (
          <Text style={styles.conflictText}>Selected dates conflict with an existing booking.</Text>
        ) : null}
        <TouchableOpacity
          style={[styles.actionButton, (!(startDate && endDate) || dateConflict) && styles.disabledButton]}
          disabled={!startDate || !endDate || dateConflict}
          onPress={handleBook}
        >
          <Text style={styles.actionText}>Book Now</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.deepBlack },
  image: { width: '100%', height: 300 },
  content: { padding: 24 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  title: { color: Colors.ivory, fontSize: 24, fontWeight: '700', flex: 1, marginRight: 12 },
  price: { color: Colors.champagneGold, fontSize: 18, fontWeight: '700' },
  subtitle: { color: Colors.white60, fontSize: 14, marginBottom: 16 },
  description: { color: Colors.white80, fontSize: 15, lineHeight: 22, marginBottom: 24 },
  sectionTitle: { color: Colors.ivory, fontSize: 18, fontWeight: '700', marginBottom: 12 },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 24 },
  tag: { backgroundColor: Colors.charcoal, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10, marginRight: 10, marginBottom: 10 },
  tagText: { color: Colors.white60, fontSize: 12 },
  dateRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
  dateBox: { flex: 1, backgroundColor: Colors.charcoal, borderRadius: 16, padding: 16, marginRight: 12 },
  dateLabel: { color: Colors.white60, fontSize: 12, marginBottom: 6 },
  dateValue: { color: Colors.ivory, fontSize: 14, fontWeight: '600' },
  datePickerRow: { marginBottom: 24 },
  dateChip: { width: 90, height: 90, borderRadius: 18, backgroundColor: Colors.charcoal, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  dateChipSelected: { backgroundColor: Colors.champagneGold },
  dateChipText: { color: Colors.ivory, fontSize: 14, fontWeight: '600' },
  disabledSlot: { backgroundColor: 'rgba(255,255,255,0.08)' },
  disabledSlotText: { color: 'rgba(255,255,255,0.4)' },
  guestsRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  guestControls: { flexDirection: 'row', alignItems: 'center' },
  guestButton: { width: 36, height: 36, borderRadius: 12, backgroundColor: Colors.charcoal, justifyContent: 'center', alignItems: 'center' },
  guestButtonText: { color: Colors.ivory, fontSize: 20, fontWeight: '700' },
  guestCount: { color: Colors.ivory, fontSize: 16, marginHorizontal: 16 },
  footer: { padding: 24, borderTopWidth: 1, borderTopColor: Colors.white10, backgroundColor: Colors.deepBlack },
  totalText: { color: Colors.white80, fontSize: 16, marginBottom: 12 },
  conflictText: { color: Colors.error, fontSize: 13, marginBottom: 10 },
  actionButton: { backgroundColor: Colors.champagneGold, borderRadius: 14, height: 56, justifyContent: 'center', alignItems: 'center' },
  disabledButton: { backgroundColor: Colors.white10 },
  actionText: { color: Colors.pureBlack, fontSize: 16, fontWeight: '700' },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.deepBlack },
  emptyText: { color: Colors.white60, fontSize: 16 },
});

export default RoomDetailScreen;
