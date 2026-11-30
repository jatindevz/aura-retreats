import { useNavigation } from '@react-navigation/native';
import React, { useEffect, useMemo } from 'react';
import { FlatList, ImageBackground, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useBookingStore } from '../../store/bookingStore';
import { Colors } from '../../theme/colors';
import { formatDate } from '../../utils/format';

const categories = [
  {
    title: 'Rooms',
    destination: 'Rooms',
    image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=400&q=80',
  },
  {
    title: 'Dining',
    destination: 'Dining',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&q=80',
  },
  {
    title: 'Spa',
    destination: 'Spa',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=400&q=80',
  },
  {
    title: 'Experiences',
    destination: 'Experiences',
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&q=80',
  },
];

const HomeScreen = () => {
  const navigation = useNavigation<any>();
  const bookings = useBookingStore((state) => state.bookings);
  const loadBookings = useBookingStore((state) => state.loadBookings);

  useEffect(() => {
    loadBookings();
  }, [loadBookings]);

  const booking = useMemo(() => {
    const today = new Date().toISOString().slice(0, 10);
    return bookings
      .filter((item) => item.start_date && item.start_date.slice(0, 10) >= today)
      .sort((a, b) => (a.start_date || '').localeCompare(b.start_date || ''))[0];
  }, [bookings]);

  return (
    <ScrollView style={styles.container}>
      <ImageBackground
        source={{ uri: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&q=80' }}
        resizeMode="cover"
        style={styles.hero}
      >
        <View style={styles.overlay} />
        <View style={styles.heroContent}>
          <Text style={styles.title}>Aura Retreats</Text>
          <Text style={styles.subtitle}>Kyoto, Japan</Text>
        </View>
      </ImageBackground>

      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Welcome back,</Text>
        <Text style={styles.sectionSubtitle}>Discover your next stay in Kyoto</Text>

        {booking ? (
          <TouchableOpacity style={styles.bookingCard} onPress={() => navigation.navigate('Reservations')}>
            <View style={styles.bookingImage}>
              <ImageBackground source={{ uri: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=200&q=80' }} style={styles.bookingImage} imageStyle={{ borderRadius: 12 }}>
                <View style={styles.bookingImageOverlay} />
              </ImageBackground>
            </View>
            <View style={styles.bookingDetails}>
              <Text style={styles.bookingTitle}>{booking.item_name}</Text>
              <Text style={styles.bookingText}>
                {formatDate(booking.start_date)} - {formatDate(booking.end_date)}
              </Text>
              <View style={styles.statusBadge}>
                <Text style={styles.statusText}>{booking.status}</Text>
              </View>
            </View>
          </TouchableOpacity>
        ) : null}

        <Text style={[styles.sectionTitle, { marginTop: 24 }]}>Experience Luxury</Text>
        <FlatList
          data={categories}
          horizontal
          keyExtractor={(item) => item.title}
          contentContainerStyle={styles.categoryList}
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.categoryCard} onPress={() => navigation.navigate(item.destination)}>
              <ImageBackground source={{ uri: item.image }} style={styles.categoryImage} imageStyle={{ borderRadius: 18 }}>
                <View style={styles.categoryOverlay} />
                <Text style={styles.categoryTitle}>{item.title}</Text>
              </ImageBackground>
            </TouchableOpacity>
          )}
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { backgroundColor: Colors.deepBlack },
  hero: { height: 320, justifyContent: 'flex-end' },
  overlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(10,10,10,0.55)' },
  heroContent: { padding: 24 },
  title: { color: Colors.ivory, fontSize: 36, fontWeight: '700' },
  subtitle: { color: Colors.white60, marginTop: 8, fontSize: 16 },
  content: { padding: 24 },
  sectionTitle: { color: Colors.ivory, fontSize: 22, fontWeight: '700' },
  sectionSubtitle: { color: Colors.white60, marginTop: 8, fontSize: 14 },
  bookingCard: {
    marginTop: 24,
    flexDirection: 'row',
    borderRadius: 18,
    backgroundColor: Colors.charcoal,
    overflow: 'hidden',
  },
  bookingImage: { width: 100, height: 100, borderRadius: 18, overflow: 'hidden' },
  bookingImageOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.22)' },
  bookingDetails: { flex: 1, padding: 16 },
  bookingTitle: { color: Colors.ivory, fontSize: 16, fontWeight: '700' },
  bookingText: { color: Colors.white60, marginTop: 4, fontSize: 13 },
  statusBadge: { marginTop: 8, alignSelf: 'flex-start', backgroundColor: 'rgba(212,175,55,0.18)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  statusText: { color: Colors.champagneGold, fontSize: 12, fontWeight: '700' },
  categoryList: { paddingTop: 16, paddingBottom: 12 },
  categoryCard: { marginRight: 16, width: 180, height: 180, borderRadius: 18, overflow: 'hidden' },
  categoryImage: { flex: 1, justifyContent: 'flex-end' },
  categoryOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.35)', borderRadius: 18 },
  categoryTitle: { color: Colors.ivory, fontSize: 18, fontWeight: '700', margin: 16 },
});

export default HomeScreen;
