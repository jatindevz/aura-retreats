import React, { useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useResourceStore, type RoomItem } from '../../store/resourceStore';
import { Colors } from '../../theme/colors';

const RoomsScreen = () => {
  const navigation = useNavigation<any>();
  const rooms = useResourceStore((state) => state.rooms);
  const loadRooms = useResourceStore((state) => state.loadRooms);
  const loading = useResourceStore((state) => state.loading);

  useEffect(() => {
    loadRooms();
  }, [loadRooms]);

  const renderRoom = ({ item }: { item: RoomItem }) => (
    <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('RoomDetail', { roomId: item.id })}>
      <Image source={{ uri: item.image }} style={styles.image} />
      <View style={styles.cardBody}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>{item.name}</Text>
          <Text style={styles.price}>¥{item.price}</Text>
        </View>
        <Text style={styles.cardSubtitle}>{item.size}m² • Up to {item.occupancy} guests</Text>
        <Text style={styles.description} numberOfLines={2}>{item.description}</Text>
      </View>
    </TouchableOpacity>
  );

  if (loading && rooms.length === 0) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.champagneGold} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={rooms}
        keyExtractor={(item) => item.id}
        renderItem={renderRoom}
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
  image: { width: '100%', height: 200 },
  cardBody: { padding: 16 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  cardTitle: { color: Colors.ivory, fontSize: 18, fontWeight: '700', flex: 1, marginRight: 12 },
  price: { color: Colors.champagneGold, fontSize: 16, fontWeight: '700' },
  cardSubtitle: { color: Colors.white60, fontSize: 13, marginBottom: 8 },
  description: { color: Colors.white60, fontSize: 14, lineHeight: 20 },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.deepBlack },
});

export default RoomsScreen;
