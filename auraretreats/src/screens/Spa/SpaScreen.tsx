import React, { useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useResourceStore, type TreatmentItem } from '../../store/resourceStore';
import { Colors } from '../../theme/colors';

const SpaScreen = () => {
  const navigation = useNavigation<any>();
  const treatments = useResourceStore((state) => state.treatments);
  const loadTreatments = useResourceStore((state) => state.loadTreatments);
  const loading = useResourceStore((state) => state.loading);

  useEffect(() => {
    loadTreatments();
  }, [loadTreatments]);

  const renderTreatment = ({ item }: { item: TreatmentItem }) => (
    <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('TreatmentDetail', { treatmentId: item.id })}>
      <Image source={{ uri: item.image }} style={styles.image} />
      <View style={styles.cardBody}>
        <Text style={styles.cardTitle}>{item.name}</Text>
        <Text style={styles.cardSubtitle}>{item.duration} min • ¥{item.price}</Text>
        <View style={styles.badgeRow}>
          {item.benefits.slice(0, 2).map((benefit) => (
            <View key={benefit} style={styles.benefitBadge}>
              <Text style={styles.benefitText}>{benefit}</Text>
            </View>
          ))}
        </View>
      </View>
    </TouchableOpacity>
  );

  if (loading && treatments.length === 0) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.champagneGold} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={treatments}
        keyExtractor={(item) => item.id}
        renderItem={renderTreatment}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.deepBlack },
  list: { padding: 24 },
  card: { marginBottom: 20, borderRadius: 16, overflow: 'hidden', backgroundColor: Colors.charcoal, flexDirection: 'row' },
  image: { width: 140, height: 200 },
  cardBody: { flex: 1, padding: 16 },
  cardTitle: { color: Colors.ivory, fontSize: 18, fontWeight: '700', marginBottom: 8 },
  cardSubtitle: { color: Colors.white60, fontSize: 14, marginBottom: 12 },
  badgeRow: { flexDirection: 'row', flexWrap: 'wrap' },
  benefitBadge: { backgroundColor: 'rgba(139,154,125,0.16)', borderRadius: 8, paddingHorizontal: 10, paddingVertical: 6, marginRight: 8, marginBottom: 8 },
  benefitText: { color: Colors.sage, fontSize: 12 },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.deepBlack },
});

export default SpaScreen;
