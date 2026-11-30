import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useResourceStore } from '../../store/resourceStore';
import { Colors } from '../../theme/colors';
import { formatCurrency } from '../../utils/format';

const ExperienceDetailScreen = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { experienceId } = route.params;
  const experience = useResourceStore((state) => state.getExperienceById(experienceId));
  const [guests, setGuests] = useState(1);

  if (!experience) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>Experience not found.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: experience.image }} style={styles.image} />
      <View style={styles.content}>
        <View style={styles.headerRow}>
          <Text style={styles.title}>{experience.name}</Text>
          <Text style={styles.price}>{formatCurrency(experience.price)}</Text>
        </View>
        <View style={styles.metaRow}>
          <Text style={styles.metaText}>{experience.duration} minutes</Text>
          <Text style={styles.metaText}>Max {experience.max_guests} guests</Text>
        </View>
        <Text style={styles.description}>{experience.description}</Text>
        <Text style={styles.sectionTitle}>Highlights</Text>
        <View style={styles.wrap}>
          {experience.highlights.map((highlight) => (
            <View key={highlight} style={styles.tag}>
              <Text style={styles.tagText}>{highlight}</Text>
            </View>
          ))}
        </View>
        <Text style={styles.sectionTitle}>Guests</Text>
        <View style={styles.guestControls}>
          <TouchableOpacity style={styles.guestButton} onPress={() => setGuests(Math.max(1, guests - 1))}>
            <Text style={styles.guestButtonText}>-</Text>
          </TouchableOpacity>
          <Text style={styles.guestCount}>{guests}</Text>
          <TouchableOpacity style={styles.guestButton} onPress={() => setGuests(Math.min(experience.max_guests, guests + 1))}>
            <Text style={styles.guestButtonText}>+</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.priceRow}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalValue}>{formatCurrency(experience.price * guests)}</Text>
        </View>
        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('BookingSummary', { itemType: 'experience', itemId: experienceId, guests })}>
          <Text style={styles.buttonText}>Book Experience</Text>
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
  metaRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 18 },
  metaText: { color: Colors.white60, fontSize: 13 },
  description: { color: Colors.white80, fontSize: 15, lineHeight: 22, marginBottom: 24 },
  sectionTitle: { color: Colors.ivory, fontSize: 18, fontWeight: '700', marginBottom: 12 },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 24 },
  tag: { backgroundColor: Colors.charcoal, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10, marginRight: 10, marginBottom: 10 },
  tagText: { color: Colors.white60, fontSize: 12 },
  guestControls: { flexDirection: 'row', alignItems: 'center', marginBottom: 24 },
  guestButton: { width: 40, height: 40, borderRadius: 12, backgroundColor: Colors.charcoal, justifyContent: 'center', alignItems: 'center' },
  guestButtonText: { color: Colors.ivory, fontSize: 22, fontWeight: '700' },
  guestCount: { color: Colors.ivory, fontSize: 18, marginHorizontal: 20 },
  priceRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 24 },
  totalLabel: { color: Colors.white60, fontSize: 16 },
  totalValue: { color: Colors.champagneGold, fontSize: 18, fontWeight: '700' },
  button: { backgroundColor: Colors.champagneGold, borderRadius: 14, height: 56, justifyContent: 'center', alignItems: 'center' },
  buttonText: { color: Colors.pureBlack, fontSize: 16, fontWeight: '700' },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.deepBlack },
  emptyText: { color: Colors.white60, fontSize: 16 },
});

export default ExperienceDetailScreen;
