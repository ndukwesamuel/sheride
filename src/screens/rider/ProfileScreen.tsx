import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { useAuthStore } from '../../store/authStore';
import { colors, gradients, font } from '../../utils/theme';

const MENU = [
  { icon: '✏️', label: 'Edit Profile',         nav: 'EditProfile' },
  { icon: '🆘', label: 'Emergency Contacts',    nav: 'EmergencyContacts' },
  { icon: '🔔', label: 'Notifications',         nav: 'Notifications' },
  { icon: '❓', label: 'Help & Support',        nav: 'HelpSupport' },
];

export default function ProfileScreen() {
  const navigation = useNavigation<any>();
  const rider = useAuthStore((s) => s.rider);
  const logout = useAuthStore((s) => s.logout);

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <LinearGradient colors={gradients.primary} start={{x:0,y:0}} end={{x:1,y:1}} style={styles.hero}>
        <View style={styles.blob} />
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{rider?.initials ?? 'CO'}</Text>
        </View>
        <Text style={styles.name}>{rider?.name ?? 'Chidinma Okonkwo'}</Text>
        <Text style={styles.phone}>{rider?.phone}</Text>
        <View style={styles.pillRow}>
          <View style={styles.pill}><Text style={styles.pillText}>{rider?.totalRides ?? 47} rides</Text></View>
          <View style={styles.pill}><Text style={styles.pillText}>⭐ {rider?.rating ?? 4.9} rating</Text></View>
        </View>
      </LinearGradient>

      <ScrollView style={styles.surface} contentContainerStyle={{ padding: 18 }}>
        <View style={styles.card}>
          {MENU.map((item, i) => (
            <TouchableOpacity
              key={item.label}
              style={[styles.menuRow, i === MENU.length - 1 && { borderBottomWidth: 0 }]}
              onPress={() => navigation.navigate(item.nav)}
              activeOpacity={0.7}
            >
              <View style={styles.menuIcon}><Text style={{ fontSize: 16 }}>{item.icon}</Text></View>
              <Text style={styles.menuLabel}>{item.label}</Text>
              <Text style={styles.chev}>›</Text>
            </TouchableOpacity>
          ))}
          <TouchableOpacity style={styles.menuRow} onPress={logout} activeOpacity={0.7}>
            <View style={[styles.menuIcon, { backgroundColor: 'rgba(239,68,68,0.08)' }]}><Text style={{ fontSize: 16 }}>🚪</Text></View>
            <Text style={[styles.menuLabel, { color: colors.error, fontFamily: font.bold }]}>Log Out</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: { paddingTop: 54, paddingBottom: 36, alignItems: 'center', gap: 10, position: 'relative', overflow: 'hidden' },
  blob: { position: 'absolute', top: -50, right: -50, width: 180, height: 180, borderRadius: 90, backgroundColor: 'rgba(255,255,255,0.06)' },
  avatar: { width: 76, height: 76, borderRadius: 38, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center', borderWidth: 3, borderColor: 'rgba(255,255,255,0.3)' },
  avatarText: { color: '#fff', fontSize: 26, fontFamily: font.extrabold },
  name: { fontSize: 20, fontFamily: font.extrabold, color: '#fff', letterSpacing: -0.4 },
  phone: { fontSize: 12, color: 'rgba(255,255,255,0.7)', marginTop: -4, fontFamily: font.medium },
  pillRow: { flexDirection: 'row', gap: 8 },
  pill: { backgroundColor: 'rgba(255,255,255,0.18)', borderRadius: 20, paddingHorizontal: 11, paddingVertical: 4 },
  pillText: { fontSize: 11, color: '#fff', fontFamily: font.bold },
  surface: { flex: 1, backgroundColor: colors.bg, marginTop: -20, borderTopLeftRadius: 28, borderTopRightRadius: 28 },
  card: { backgroundColor: '#fff', borderRadius: 18, paddingHorizontal: 4 },
  menuRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 14, paddingVertical: 13, borderBottomWidth: 1, borderBottomColor: 'rgba(0,0,0,0.05)' },
  menuIcon: { width: 38, height: 38, borderRadius: 12, backgroundColor: 'rgba(192,84,122,0.08)', alignItems: 'center', justifyContent: 'center' },
  menuLabel: { flex: 1, fontSize: 13, fontFamily: font.semibold, color: colors.text },
  chev: { color: colors.textLight, fontSize: 18 },
});
