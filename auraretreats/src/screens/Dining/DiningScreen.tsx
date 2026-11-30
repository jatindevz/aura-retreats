import React, { useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useResourceStore, type RestaurantItem } from '../../store/resourceStore';
import { Colors } from '../../theme/colors';

const DiningScreen = () => {
  const navigation = useNavigation<any>();
  const restaurants = useResourceStore((state) => state.restaurants);
  const loadRestaurants = useResourceStore((state) => state.loadRestaurants);
  const loading = useResourceStore((state) => state.loading);

  useEffect(() => {
    loadRestaurants();
  }, [loadRestaurants]);

  const renderRestaurant = ({ item }: { item: RestaurantItem }) => (
    <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('RestaurantDetail', { restaurantId: item.id })}>
      <Image source={{ uri: item.image }} style={styles.image} />
      <View style={styles.cardBody}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>{item.name}</Text>
          <View style={styles.ratingBadge}>
            <Text style={styles.ratingText}>{item.rating.toFixed(1)}</Text>
          </View>
        </View>
        <Text style={styles.cardSubtitle}>{item.cuisine}</Text>
        <Text style={styles.description}>{item.price_range}</Text>
      </View>
    </TouchableOpacity>
  );

  if (loading && restaurants.length === 0) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.champagneGold} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={restaurants}
        keyExtractor={(item) => item.id}
        renderItem={renderRestaurant}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.deepBlack },
  list: { padding: 24 },
  card: { marginBottom: 20, borderRadius: 16, overflow: 'hidden', backgroundColor: Colors.charcoal },
  image: { width: '100%', height: 220 },
  cardBody: { padding: 16 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  cardTitle: { color: Colors.ivory, fontSize: 18, fontWeight: '700', flex: 1, marginRight: 12 },
  ratingBadge: { backgroundColor: Colors.champagneGold, borderRadius: 12, paddingHorizontal: 10, paddingVertical: 4 },
  ratingText: { color: Colors.pureBlack, fontWeight: '700' },
  cardSubtitle: { color: Colors.sage, fontSize: 13, marginBottom: 6 },
  description: { color: Colors.white60, fontSize: 14 },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.deepBlack },
});

export default DiningScreen;
