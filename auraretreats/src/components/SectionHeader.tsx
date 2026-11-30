import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '../theme/colors';

type SectionHeaderProps = {
  title: string;
  subtitle?: string;
};

const SectionHeader = ({ title, subtitle }: SectionHeaderProps) => (
  <View style={styles.container}>
    <Text style={styles.title}>{title}</Text>
    {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
  </View>
);

const styles = StyleSheet.create({
  container: { marginBottom: 16 },
  title: { color: Colors.ivory, fontSize: 24, fontWeight: '700' },
  subtitle: { color: Colors.white60, fontSize: 14, marginTop: 6 },
});

export default SectionHeader;
