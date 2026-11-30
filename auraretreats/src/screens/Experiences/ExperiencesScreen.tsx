import React, { useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useResourceStore, type ExperienceItem } from '../../store/resourceStore';
import { Colors } from '../../theme/colors';

const ExperiencesScreen = () => {
  const navigation = useNavigation<any>();
  const experiences = useResourceStore((state) => state.experiences);
  const loadExperiences = useResourceStore((state) => state.loadExperiences);
  const loading = useResourceStore((state) => state.loading);

  useEffect(() => {
    loadExperiences();
  }, [loadExperiences]);

  const renderExperience = ({ item }: { item: ExperienceItem }) => (
    <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('ExperienceDetail', { experienceId: item.id })}>
      <Image source={{ uri: item.image }} style={styles.image} />
      <View style={styles.cardBody}>
        <Text style={styles.cardTitle}>{item.name}</Text>
        <Text style={styles.cardSubtitle}>{item.duration} min • Max {item.max_guests} guests</Text>
        <Text style={styles.price}>¥{item.price}</Text>
      </View>
      <View style={styles.arrowContainer}>
        <Text style={styles.arrow}>{'>'}</Text>
      </View>
    </TouchableOpacity>
  );

  if (loading && experiences.length === 0) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.champagneGold} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={experiences}
        keyExtractor={(item) => item.id}
        renderItem={renderExperience}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.deepBlack },
  list: { padding: 24 },
  card: { marginBottom: 16, borderRadius: 16, overflow: 'hidden', backgroundColor: Colors.charcoal, flexDirection: 'row', alignItems: 'center' },
  image: { width: 120, height: 160 },
  cardBody: { flex: 1, padding: 16 },
  cardTitle: { color: Colors.ivory, fontSize: 18, fontWeight: '700', marginBottom: 6 },
  cardSubtitle: { color: Colors.white60, fontSize: 13, marginBottom: 12 },
  price: { color: Colors.champagneGold, fontSize: 16, fontWeight: '700' },
  arrowContainer: { paddingRight: 16 },
  arrow: { color: Colors.white40, fontSize: 22 },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.deepBlack },
});

export default ExperiencesScreen;
