import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { Colors } from '../theme/colors';

const SettingsScreen = () => {
  const [darkMode, setDarkMode] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [language] = useState('English');
  const [currency] = useState('JPY (¥)');

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Settings</Text>
        <View style={styles.section}>
          <SettingRow label="Dark Mode" control={<Switch value={darkMode} onValueChange={setDarkMode} thumbColor={Colors.champagneGold} trackColor={{ false: Colors.white20, true: Colors.sage }} />} />
          <Divider />
          <SettingRow label="Notifications" control={<Switch value={notifications} onValueChange={setNotifications} thumbColor={Colors.champagneGold} trackColor={{ false: Colors.white20, true: Colors.sage }} />} />
          <Divider />
          <SettingRow label="Language" value={language} onPress={() => {}} />
          <Divider />
          <SettingRow label="Currency" value={currency} onPress={() => {}} />
        </View>
        <Text style={styles.subtitle}>Support</Text>
        <View style={styles.section}>
          <SettingRow label="Help Center" onPress={() => {}} />
          <Divider />
          <SettingRow label="Contact Us" onPress={() => {}} />
          <Divider />
          <SettingRow label="Rate the App" onPress={() => {}} />
        </View>
        <Text style={styles.subtitle}>About</Text>
        <View style={styles.section}>
          <SettingRow label="Version" value="1.0.0" />
          <Divider />
          <SettingRow label="Terms of Service" onPress={() => {}} />
          <Divider />
          <SettingRow label="Privacy Policy" onPress={() => {}} />
        </View>
      </ScrollView>
    </View>
  );
};

const SettingRow = ({ label, value, control, onPress }: { label: string; value?: string; control?: React.ReactNode; onPress?: () => void }) => (
  <TouchableOpacity style={styles.settingRow} onPress={onPress} activeOpacity={onPress ? 0.6 : 1}>
    <View>
      <Text style={styles.settingLabel}>{label}</Text>
      {value ? <Text style={styles.settingValue}>{value}</Text> : null}
    </View>
    {control || (onPress ? <Text style={styles.chevron}>{'>'}</Text> : null)}
  </TouchableOpacity>
);

const Divider = () => <View style={styles.divider} />;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.deepBlack },
  content: { padding: 24 },
  title: { color: Colors.ivory, fontSize: 28, fontWeight: '700', marginBottom: 24 },
  subtitle: { color: Colors.ivory, fontSize: 18, fontWeight: '700', marginVertical: 16 },
  section: { backgroundColor: Colors.charcoal, borderRadius: 18, overflow: 'hidden' },
  settingRow: { padding: 18, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  settingLabel: { color: Colors.ivory, fontSize: 16 },
  settingValue: { color: Colors.white60, fontSize: 14, marginTop: 4 },
  divider: { height: 1, backgroundColor: Colors.white10, marginLeft: 18 },
  chevron: { color: Colors.white40, fontSize: 16 },
});

export default SettingsScreen;
