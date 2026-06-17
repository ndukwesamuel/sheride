import React from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAuthStore } from '../../store/authStore';
import { NEARBY_DRIVERS } from '../../utils/dummyData';
import { colors, font } from '../../utils/theme';

const QUICK_PLACES = [
  { icon: '🏠', label: 'Home' },
  { icon: '💼', label: 'Work' },
  { icon: '🏥', label: 'Hospital' },
  { icon: '🛒', label: 'Market' },
];

export default function HomeScreen() {
  const navigation = useNavigation<any>();
  const rider = useAuthStore((s) => s.rider);

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      {/* Fake map area */}
      <View style={styles.mapArea}>
        <View style={styles.road1} />
        <View style={styles.road2} />
        <View style={styles.roadV1} />
        <View style={styles.roadV2} />

        <View style={[styles.pinYou, { top: '48%', left: '36%' }]}>
          <Text style={styles.pinEmoji}>📍</Text>
        </View>
        {NEARBY_DRIVERS.map((d, i) => (
          <View
            key={d.id}
            style={[
              styles.pinDriver,
              i === 0 ? { top: '24%', left: '54%' } : { top: '37%', left: '16%' },
            ]}
          >
            <Text style={styles.pinEmoji}>🚗</Text>
          </View>
        ))}

        <View style={styles.greetingBubble}>
          <Text style={styles.greetingText}>Hi {rider?.firstName ?? 'there'} 👋</Text>
        </View>

        <View style={styles.nearbyBubble}>
          <View style={styles.liveDot} />
          <Text style={styles.nearbyText}>{NEARBY_DRIVERS.length} drivers nearby</Text>
        </View>

        <TouchableOpacity
          style={styles.sosFab}
          onPress={() => navigation.navigate('SOS')}
          activeOpacity={0.8}
        >
          <Text style={styles.sosText}>🆘</Text>
        </TouchableOpacity>
      </View>

      {/* Where-to sheet */}
      <View style={styles.sheet}>
        <View style={styles.sheetHandle} />
        <Text style={styles.sheetTitle}>Where to?</Text>

        <TouchableOpacity
          style={styles.searchInput}
          onPress={() => navigation.navigate('Search')}
          activeOpacity={0.7}
        >
          <Text style={styles.searchIcon}>🔍</Text>
          <Text style={styles.searchPlaceholder}>Search your destination…</Text>
        </TouchableOpacity>

        <View style={styles.quickRow}>
          {QUICK_PLACES.map((p) => (
            <TouchableOpacity
              key={p.label}
              style={styles.quickItem}
              onPress={() => navigation.navigate('Search')}
              activeOpacity={0.7}
            >
              <Text style={styles.quickEmoji}>{p.icon}</Text>
              <Text style={styles.quickLabel}>{p.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mapArea: {
    flex: 1,
    backgroundColor: '#F5E8EF',
    position: 'relative',
    overflow: 'hidden',
  },
  road1: {
    position: 'absolute', top: '33%', left: 0, right: 0, height: 9,
    backgroundColor: 'rgba(255,255,255,0.7)',
  },
  road2: {
    position: 'absolute', top: '58%', left: 0, right: 0, height: 9,
    backgroundColor: 'rgba(255,255,255,0.7)',
  },
  roadV1: {
    position: 'absolute', left: '28%', top: 0, bottom: 0, width: 9,
    backgroundColor: 'rgba(255,255,255,0.7)',
  },
  roadV2: {
    position: 'absolute', left: '62%', top: 0, bottom: 0, width: 9,
    backgroundColor: 'rgba(255,255,255,0.7)',
  },
  pinYou: {
    position: 'absolute', width: 32, height: 32, borderRadius: 16,
    backgroundColor: colors.pink, borderWidth: 2.5, borderColor: '#fff',
    alignItems: 'center', justifyContent: 'center',
    shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 6, shadowOffset: { width: 0, height: 3 },
  },
  pinDriver: {
    position: 'absolute', width: 28, height: 28, borderRadius: 14,
    backgroundColor: colors.purple, borderWidth: 2.5, borderColor: '#fff',
    alignItems: 'center', justifyContent: 'center',
    shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 6, shadowOffset: { width: 0, height: 3 },
  },
  pinEmoji: { fontSize: 13 },
  greetingBubble: {
    position: 'absolute', top: 50, left: '50%', marginLeft: -65,
    backgroundColor: 'rgba(255,255,255,0.96)', borderRadius: 20,
    paddingHorizontal: 16, paddingVertical: 7,
    shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 8, shadowOffset: { width: 0, height: 3 },
  },
  greetingText: { fontSize: 12, fontFamily: font.bold, color: colors.text },
  nearbyBubble: {
    position: 'absolute', top: 50, left: 16,
    backgroundColor: '#fff', borderRadius: 14, paddingHorizontal: 12, paddingVertical: 7,
    flexDirection: 'row', alignItems: 'center', gap: 6,
    shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 8, shadowOffset: { width: 0, height: 3 },
  },
  liveDot: { width: 7, height: 7, borderRadius: 3.5, backgroundColor: colors.success },
  nearbyText: { fontSize: 10, fontFamily: font.bold, color: colors.text },
  sosFab: {
    position: 'absolute', top: 50, right: 16, width: 40, height: 40, borderRadius: 20,
    backgroundColor: colors.error, alignItems: 'center', justifyContent: 'center',
    shadowColor: colors.error, shadowOpacity: 0.5, shadowRadius: 12, shadowOffset: { width: 0, height: 4 }, elevation: 8,
  },
  sosText: { fontSize: 15 },
  sheet: {
    backgroundColor: '#fff', borderTopLeftRadius: 24, borderTopRightRadius: 24,
    paddingHorizontal: 18, paddingTop: 12, paddingBottom: 18,
    shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 24, shadowOffset: { width: 0, height: -4 },
  },
  sheetHandle: {
    width: 38, height: 4, borderRadius: 2, backgroundColor: '#E0D4E8',
    alignSelf: 'center', marginBottom: 14,
  },
  sheetTitle: { fontSize: 18, fontFamily: font.extrabold, color: colors.text, letterSpacing: -0.4, marginBottom: 13 },
  searchInput: {
    backgroundColor: colors.bgInputFocus, borderRadius: 14, paddingHorizontal: 16, paddingVertical: 13,
    flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 13,
    borderWidth: 1.5, borderColor: colors.pink,
  },
  searchIcon: { fontSize: 17 },
  searchPlaceholder: { fontSize: 13, color: colors.textHint, fontFamily: font.medium },
  quickRow: { flexDirection: 'row', gap: 8 },
  quickItem: {
    flex: 1, backgroundColor: colors.bg, borderRadius: 14, paddingVertical: 12,
    alignItems: 'center', borderWidth: 1, borderColor: 'rgba(192,84,122,0.08)',
  },
  quickEmoji: { fontSize: 22 },
  quickLabel: { fontSize: 10, fontFamily: font.bold, color: colors.textMuted, marginTop: 4 },
});
