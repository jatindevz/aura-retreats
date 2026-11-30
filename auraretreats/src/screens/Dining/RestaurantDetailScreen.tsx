import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { useResourceStore } from '../../store/resourceStore';
import { Colors } from '../../theme/colors';

const RestaurantDetailScreen = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { restaurantId } = route.params;
  const restaurant = useResourceStore((state) => state.getRestaurantById(restaurantId));

  if (!restaurant) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>Restaurant not found.</Text>
      </View>
    );
  }

  const menu = [
    { name: 'Seasonal Kaiseki Course', price: '¥25,000', description: '9-course seasonal tasting menu' },
    { name: "Chef's Selection Sashimi", price: '¥12,000', description: 'Premium raw fish selection' },
    { name: 'Wagyu A5 Steak', price: '¥18,000', description: 'Grade A5 Japanese wagyu' },
    { name: 'Vegetarian Zen Plate', price: '¥15,000', description: 'Seasonal vegetables, temple style' },
  ];

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: restaurant.image }} style={styles.image} />
      <View style={styles.content}>
        <View style={styles.headerRow}>
          <Text style={styles.title}>{restaurant.name}</Text>
          <View style={styles.ratingBadge}>
            <Text style={styles.ratingText}>{restaurant.rating.toFixed(1)}</Text>
          </View>
        </View>
        <Text style={styles.subtitle}>{restaurant.cuisine}</Text>
        <Text style={styles.infoText}>Hours: {restaurant.hours}</Text>
        <Text style={styles.description}>{restaurant.description}</Text>
        <Text style={styles.sectionTitle}>Menu Highlights</Text>
        {menu.map((item) => (
          <View key={item.name} style={styles.menuItem}>
            <View style={{ flex: 1 }}>
              <Text style={styles.menuTitle}>{item.name}</Text>
              <Text style={styles.menuDescription}>{item.description}</Text>
            </View>
            <Text style={styles.menuPrice}>{item.price}</Text>
          </View>
        ))}
        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('BookingSummary', { itemType: 'restaurant', itemId: restaurantId })}>
          <Text style={styles.buttonText}>Reserve a Table</Text>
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
  ratingBadge: { backgroundColor: 'rgba(212,175,55,0.18)', borderRadius: 16, paddingHorizontal: 12, paddingVertical: 6 },
  ratingText: { color: Colors.champagneGold, fontWeight: '700' },
  subtitle: { color: Colors.sage, fontSize: 14, marginBottom: 8 },
  infoText: { color: Colors.white60, fontSize: 14, marginBottom: 20 },
  description: { color: Colors.white80, fontSize: 15, lineHeight: 22, marginBottom: 24 },
  sectionTitle: { color: Colors.ivory, fontSize: 18, fontWeight: '700', marginBottom: 16 },
  menuItem: { backgroundColor: Colors.charcoal, borderRadius: 16, padding: 16, marginBottom: 16 },
  menuTitle: { color: Colors.ivory, fontSize: 16, fontWeight: '700', marginBottom: 6 },
  menuDescription: { color: Colors.white60, fontSize: 13, marginBottom: 6 },
  menuPrice: { color: Colors.champagneGold, fontSize: 16, fontWeight: '700' },
  button: { marginTop: 8, backgroundColor: Colors.champagneGold, borderRadius: 14, height: 56, justifyContent: 'center', alignItems: 'center' },
  buttonText: { color: Colors.pureBlack, fontSize: 16, fontWeight: '700' },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.deepBlack },
  emptyText: { color: Colors.white60, fontSize: 16 },
});

export default RestaurantDetailScreen;
