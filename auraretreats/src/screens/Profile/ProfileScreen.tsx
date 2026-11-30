import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAuthStore } from '../../store/authStore';
import { Colors } from '../../theme/colors';

const ProfileScreen = () => {
  const navigation = useNavigation<any>();
  const user = useAuthStore((state) => state.user);
  const signOut = useAuthStore((state) => state.signOut);

  const displayName = user?.user_metadata?.full_name ?? 'Guest';
  const email = user?.email ?? 'guest@example.com';
  const initial = displayName.charAt(0).toUpperCase();

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.avatarCircle}>
          <Text style={styles.avatarText}>{initial}</Text>
        </View>
        <Text style={styles.name}>{displayName}</Text>
        <Text style={styles.email}>{email}</Text>
        <View style={styles.menu}> 
          <MenuItem label="Edit Profile" onPress={() => navigation.navigate('EditProfile')} />
          <MenuItem label="My Reservations" onPress={() => navigation.navigate('Reservations')} />
          <MenuItem label="Settings" onPress={() => navigation.navigate('Settings')} />
          <View style={styles.divider} />
          <MenuItem label="Sign Out" onPress={async () => { await signOut(); navigation.reset({ index: 0, routes: [{ name: 'Onboarding' }] }); }} labelColor={Colors.error} />
        </View>
      </ScrollView>
    </View>
  );
};

const MenuItem = ({ label, onPress, labelColor }: { label: string; onPress: () => void; labelColor?: string }) => (
  <TouchableOpacity style={styles.menuItem} onPress={onPress}>
    <Text style={[styles.menuItemText, labelColor ? { color: labelColor } : null]}>{label}</Text>
    <Text style={styles.menuItemArrow}>{'>'}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.deepBlack },
  content: { padding: 24 },
  avatarCircle: { width: 100, height: 100, borderRadius: 50, backgroundColor: Colors.charcoal, justifyContent: 'center', alignItems: 'center', marginBottom: 16 },
  avatarText: { color: Colors.champagneGold, fontSize: 42, fontWeight: '700' },
  name: { color: Colors.ivory, fontSize: 24, fontWeight: '700', marginBottom: 4 },
  email: { color: Colors.white60, fontSize: 14, marginBottom: 24 },
  menu: { backgroundColor: Colors.charcoal, borderRadius: 18, paddingVertical: 8 },
  menuItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 18, paddingHorizontal: 20, borderBottomWidth: 1, borderBottomColor: Colors.white10 },
  menuItemText: { color: Colors.ivory, fontSize: 16 },
  menuItemArrow: { color: Colors.white40, fontSize: 16 },
  divider: { height: 1, backgroundColor: Colors.white10, marginVertical: 8 },
});

export default ProfileScreen;
