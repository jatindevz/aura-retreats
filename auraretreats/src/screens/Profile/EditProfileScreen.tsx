import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Switch, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAuthStore } from '../../store/authStore';
import { Colors } from '../../theme/colors';

const EditProfileScreen = () => {
  const navigation = useNavigation<any>();
  const user = useAuthStore((state) => state.user);
  const updateProfile = useAuthStore((state) => state.updateProfile);
  const loading = useAuthStore((state) => state.loading);
  const [name, setName] = useState(user?.user_metadata?.full_name ?? '');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [notifications, setNotifications] = useState(true);
  const [sms, setSms] = useState(false);
  const [newsletter, setNewsletter] = useState(true);

  useEffect(() => {
    setName(user?.user_metadata?.full_name ?? '');
  }, [user]);

  const handleSave = async () => {
    if (!name.trim()) return;
    try {
      await updateProfile({ full_name: name.trim() });
      navigation.goBack();
    } catch {
      // do nothing extra for now
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Edit Profile</Text>
        <View style={styles.avatarCircle}> 
          <Text style={styles.avatarIcon}>+</Text>
        </View>
        <TextInput style={styles.input} placeholder="Full Name" placeholderTextColor={Colors.white40} value={name} onChangeText={setName} />
        <TextInput style={styles.input} placeholder="Phone Number" placeholderTextColor={Colors.white40} value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
        <TextInput style={[styles.input, styles.textArea]} placeholder="Address" placeholderTextColor={Colors.white40} value={address} onChangeText={setAddress} multiline />
        <Text style={styles.sectionTitle}>Preferences</Text>
        <View style={styles.settingRow}>
          <Text style={styles.settingText}>Email Notifications</Text>
          <Switch value={notifications} onValueChange={setNotifications} thumbColor={Colors.champagneGold} trackColor={{ false: Colors.white20, true: Colors.sage }} />
        </View>
        <View style={styles.settingRow}>
          <Text style={styles.settingText}>SMS Notifications</Text>
          <Switch value={sms} onValueChange={setSms} thumbColor={Colors.champagneGold} trackColor={{ false: Colors.white20, true: Colors.sage }} />
        </View>
        <View style={styles.settingRow}>
          <Text style={styles.settingText}>Newsletter</Text>
          <Switch value={newsletter} onValueChange={setNewsletter} thumbColor={Colors.champagneGold} trackColor={{ false: Colors.white20, true: Colors.sage }} />
        </View>
      </ScrollView>
      <View style={styles.footer}>
        <TouchableOpacity style={[styles.button, loading && styles.disabledButton]} onPress={handleSave} disabled={loading}>
          {loading ? <ActivityIndicator color={Colors.pureBlack} /> : <Text style={styles.buttonText}>Save Changes</Text>}
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.deepBlack },
  content: { padding: 24 },
  title: { color: Colors.ivory, fontSize: 28, fontWeight: '700', marginBottom: 24 },
  avatarCircle: { width: 100, height: 100, borderRadius: 50, backgroundColor: Colors.charcoal, justifyContent: 'center', alignItems: 'center', alignSelf: 'center', marginBottom: 24 },
  avatarIcon: { color: Colors.champagneGold, fontSize: 32, fontWeight: '700' },
  input: { backgroundColor: Colors.charcoal, borderRadius: 16, padding: 16, color: Colors.ivory, marginBottom: 16 },
  textArea: { height: 120, textAlignVertical: 'top' },
  sectionTitle: { color: Colors.ivory, fontSize: 18, fontWeight: '700', marginBottom: 16 },
  settingRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  settingText: { color: Colors.white80, fontSize: 15 },
  footer: { padding: 24, borderTopWidth: 1, borderTopColor: Colors.white10, backgroundColor: Colors.deepBlack },
  button: { height: 56, borderRadius: 14, backgroundColor: Colors.champagneGold, justifyContent: 'center', alignItems: 'center' },
  buttonText: { color: Colors.pureBlack, fontSize: 16, fontWeight: '700' },
  disabledButton: { backgroundColor: Colors.white10 },
});

export default EditProfileScreen;
