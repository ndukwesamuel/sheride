import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ACTIVE_DRIVER } from '../../utils/dummyData';
import { useRideStore } from '../../store/rideStore';
import { colors, font } from '../../utils/theme';

export default function TripCompletedScreen() {
  const navigation = useNavigation<any>();
  const resetRide = useRideStore((s) => s.resetRide);
  const [rating, setRating] = useState(5);

  const finish = () => {
    resetRide();
    navigation.navigate('HomeMain');
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <ScrollView contentContainerStyle={{ alignItems: 'center', padding: 20, paddingTop: 60 }}>
        <Text style={{ fontSize: 52 }}>🎉</Text>
        <Text style={styles.title}>You have arrived!</Text>

        <View style={styles.statsCard}>
          <View style={styles.statItem}><Text style={styles.statVal}>12.4</Text><Text style={styles.statLabel}>km</Text></View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}><Text style={styles.statVal}>28</Text><Text style={styles.statLabel}>min</Text></View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}><Text style={[styles.statVal, { color: colors.pink }]}>₦2,400</Text><Text style={styles.statLabel}>paid</Text></View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Rate your driver</Text>
          <View style={styles.driverRow}>
            <View style={styles.avatar}><Text style={styles.avatarText}>{ACTIVE_DRIVER.initials}</Text></View>
            <Text style={styles.driverName}>{ACTIVE_DRIVER.name}</Text>
          </View>
          <View style={styles.starsRow}>
            {[1, 2, 3, 4, 5].map((s) => (
              <TouchableOpacity key={s} onPress={() => setRating(s)}>
                <Text style={{ fontSize: 32, color: s <= rating ? '#F59E0B' : '#E0D4E8' }}>★</Text>
              </TouchableOpacity>
            ))}
          </View>
          <View style={styles.commentBox}>
            <Text style={styles.commentPlaceholder}>Leave a comment (optional)…</Text>
          </View>
        </View>

        <TouchableOpacity onPress={finish} style={styles.submitBtn} activeOpacity={0.85}>
          <Text style={styles.submitText}>Submit Rating</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 24, fontFamily: font.extrabold, color: colors.text, marginTop: 6, letterSpacing: -0.5 },
  statsCard: {
    flexDirection: 'row', backgroundColor: '#fff', borderRadius: 18, padding: 16, marginTop: 18, width: '100%',
    justifyContent: 'space-around',
  },
  statItem: { alignItems: 'center' },
  statVal: { fontSize: 22, fontFamily: font.extrabold, color: colors.text },
  statLabel: { fontSize: 11, color: colors.textMuted, marginTop: 2, fontFamily: font.medium },
  statDivider: { width: 1, backgroundColor: 'rgba(0,0,0,0.06)' },
  card: { backgroundColor: '#fff', borderRadius: 18, padding: 16, marginTop: 12, width: '100%' },
  cardTitle: { fontSize: 13, fontFamily: font.bold, color: colors.text, textAlign: 'center', marginBottom: 12 },
  driverRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 12, justifyContent: 'center' },
  avatar: { width: 36, height: 36, borderRadius: 18, backgroundColor: colors.pink, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#fff', fontSize: 12, fontFamily: font.extrabold },
  driverName: { fontSize: 14, fontFamily: font.bold, color: colors.text },
  starsRow: { flexDirection: 'row', justifyContent: 'center', gap: 8, marginBottom: 12 },
  commentBox: { backgroundColor: colors.bgInput, borderRadius: 12, padding: 12 },
  commentPlaceholder: { fontSize: 12, color: colors.textHint, fontFamily: font.medium },
  submitBtn: {
    backgroundColor: colors.pink, borderRadius: 16, paddingVertical: 15, alignItems: 'center', marginTop: 18, width: '100%',
    shadowColor: colors.pink, shadowOpacity: 0.4, shadowRadius: 20, shadowOffset: { width: 0, height: 6 },
  },
  submitText: { color: '#fff', fontSize: 14, fontFamily: font.bold },
});
