import { useNavigation, useRoute } from '@react-navigation/native';
import React, { useEffect, useState } from 'react';
import { FlatList, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useBookingStore } from '../../store/bookingStore';
import { useResourceStore } from '../../store/resourceStore';
import { Colors } from '../../theme/colors';

const timeSlots = ['10:00 AM', '11:30 AM', '2:00 PM', '3:30 PM', '5:00 PM'];
const dateOptions = Array.from({ length: 7 }).map((_, index) => {
  const date = new Date();
  date.setDate(date.getDate() + index + 1);
  return date;
});

const TreatmentDetailScreen = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { treatmentId } = route.params;
  const treatment = useResourceStore((state) => state.getTreatmentById(treatmentId));
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const loadBookings = useBookingStore((state) => state.loadBookings);
  const getBookedTreatmentTimeSlots = useBookingStore((state) => state.getBookedTreatmentTimeSlots);

  useEffect(() => {
    loadBookings();
  }, [loadBookings]);

  const bookedTimes = selectedDate ? getBookedTreatmentTimeSlots(treatmentId, selectedDate) : [];

  if (!treatment) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>Treatment not found.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: treatment.image }} style={styles.image} />
      <View style={styles.content}>
        <View style={styles.headerRow}>
          <Text style={styles.title}>{treatment.name}</Text>
          <Text style={styles.price}>¥{treatment.price}</Text>
        </View>
        <Text style={styles.subtitle}>{treatment.duration} min</Text>
        <Text style={styles.description}>{treatment.description}</Text>
        <Text style={styles.sectionTitle}>Benefits</Text>
        <View style={styles.wrap}>
          {treatment.benefits.map((benefit) => (
            <View key={benefit} style={styles.tag}>
              <Text style={styles.tagText}>{benefit}</Text>
            </View>
          ))}
        </View>
        <Text style={styles.sectionTitle}>Experience</Text>
        {[
          { title: 'Consultation', label: 'Discuss your needs and preferences' },
          { title: 'Aromatherapy', label: 'Relax with essential oils' },
          { title: 'Massage', label: 'Full body treatment' },
          { title: 'Refreshments', label: 'Enjoy herbal tea' },
        ].map((step) => (
          <View key={step.title} style={styles.stepRow}>
            <View style={styles.stepNumber}><Text style={styles.stepNumberText}>{step.title.charAt(0)}</Text></View>
            <View style={{ flex: 1 }}>
              <Text style={styles.stepTitle}>{step.title}</Text>
              <Text style={styles.stepDescription}>{step.label}</Text>
            </View>
          </View>
        ))}
        <Text style={styles.sectionTitle}>Select Date</Text>
        <FlatList
          data={dateOptions}
          horizontal
          keyExtractor={(item) => item.toISOString()}
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => {
            const selected = selectedDate?.toDateString() === item.toDateString();
            return (
              <TouchableOpacity style={[styles.dateChip, selected ? styles.dateChipSelected : null]} onPress={() => setSelectedDate(item)}>
                <Text style={[styles.dateChipText, selected ? { color: Colors.pureBlack } : null]}>{item.toLocaleDateString('en-US', { weekday: 'short' })}</Text>
                <Text style={[styles.dateChipText, selected ? { color: Colors.pureBlack } : null]}>{item.getDate()}</Text>
              </TouchableOpacity>
            );
          }}
          style={styles.datePicker}
        />
        <Text style={styles.sectionTitle}>Select Time</Text>
        <View style={styles.timeGrid}>
          {timeSlots.map((time) => {
            const selected = selectedTime === time;
            const disabled = bookedTimes.includes(time);
            return (
              <TouchableOpacity
                key={time}
                style={[styles.timeChip, selected ? styles.dateChipSelected : null, disabled ? styles.disabledSlot : null]}
                onPress={() => !disabled && setSelectedTime(time)}
                disabled={disabled}
              >
                <Text style={[styles.timeChipText, selected ? { color: Colors.pureBlack } : null, disabled ? styles.disabledSlotText : null]}>
                  {time}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
        <TouchableOpacity
          style={[styles.button, !(selectedDate && selectedTime) && styles.disabledButton]}
          disabled={!(selectedDate && selectedTime)}
          onPress={() => navigation.navigate('BookingSummary', {
            itemType: 'treatment',
            itemId: treatmentId,
            startDate: selectedDate?.toISOString(),
            timeSlot: selectedTime,
            guests: 1,
          })}
        >
          <Text style={styles.buttonText}>Book Treatment</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.deepBlack },
  image: { width: '100%', height: 300 },
  content: { padding: 24 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  title: { color: Colors.ivory, fontSize: 24, fontWeight: '700', flex: 1, marginRight: 12 },
  price: { color: Colors.champagneGold, fontSize: 18, fontWeight: '700' },
  subtitle: { color: Colors.white60, fontSize: 14, marginBottom: 18 },
  description: { color: Colors.white80, fontSize: 15, lineHeight: 22, marginBottom: 24 },
  sectionTitle: { color: Colors.ivory, fontSize: 18, fontWeight: '700', marginBottom: 12 },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 24 },
  tag: { backgroundColor: Colors.charcoal, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10, marginRight: 10, marginBottom: 10 },
  tagText: { color: Colors.white60, fontSize: 12 },
  stepRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 16 },
  stepNumber: { width: 34, height: 34, borderRadius: 17, backgroundColor: 'rgba(212,175,55,0.18)', justifyContent: 'center', alignItems: 'center', marginRight: 16 },
  stepNumberText: { color: Colors.champagneGold, fontWeight: '700' },
  stepTitle: { color: Colors.ivory, fontSize: 16, fontWeight: '700' },
  stepDescription: { color: Colors.white60, fontSize: 13, marginTop: 4 },
  datePicker: { marginBottom: 24 },
  dateChip: { width: 90, height: 90, borderRadius: 18, backgroundColor: Colors.charcoal, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  dateChipSelected: { backgroundColor: Colors.champagneGold },
  dateChipText: { color: Colors.ivory, fontSize: 14, fontWeight: '600' },
  timeGrid: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 24 },
  timeChip: { paddingHorizontal: 16, paddingVertical: 12, borderRadius: 16, backgroundColor: Colors.charcoal, marginRight: 12, marginBottom: 12 },
  timeChipText: { color: Colors.ivory, fontSize: 14 },
  disabledSlot: { backgroundColor: 'rgba(255,255,255,0.08)' },
  disabledSlotText: { color: 'rgba(255,255,255,0.4)' },
  button: { backgroundColor: Colors.champagneGold, borderRadius: 14, height: 56, justifyContent: 'center', alignItems: 'center' },
  buttonText: { color: Colors.pureBlack, fontSize: 16, fontWeight: '700' },
  disabledButton: { backgroundColor: Colors.white10 },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.deepBlack },
  emptyText: { color: Colors.white60, fontSize: 16 },
});

export default TreatmentDetailScreen;
