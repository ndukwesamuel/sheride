import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { DRIVER_EARNINGS, DRIVER_TRIP_HISTORY } from '../../utils/dummyData';
import { colors, gradients, font } from '../../utils/theme';

export default function EarningsScreen() {
  const maxAmount = Math.max(...DRIVER_EARNINGS.weeklyChart.map((d) => d.amount));
  const todayIndex = DRIVER_EARNINGS.weeklyChart.length - 1;

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <LinearGradient colors={gradients.driver} start={{x:0,y:0}} end={{x:1,y:1}} style={styles.hero}>
        <View style={styles.blob} />
        <Text style={styles.weekLabel}>THIS WEEK</Text>
        <Text style={styles.weekValue}>₦{DRIVER_EARNINGS.thisWeek.toLocaleString()}</Text>
        <View style={{ flexDirection: 'row', gap: 16, marginTop: 10 }}>
          <View>
            <Text style={styles.miniLabel}>Last week</Text>
            <Text style={styles.miniValue}>₦{DRIVER_EARNINGS.lastWeek.toLocaleString()}</Text>
          </View>
          <View style={styles.upPill}><Text style={styles.upText}>↑ 21%</Text></View>
        </View>

        <View style={styles.barChart}>
          {DRIVER_EARNINGS.weeklyChart.map((d, i) => (
            <View key={d.day} style={styles.barCol}>
              <View
                style={[
                  styles.bar,
                  { height: Math.max(8, (d.amount / maxAmount) * 60) },
                  i === todayIndex && styles.barActive,
                ]}
              />
              <Text style={[styles.barLabel, i === todayIndex && styles.barLabelActive]}>{d.day}</Text>
            </View>
          ))}
        </View>
      </LinearGradient>

      <ScrollView style={styles.surface} contentContainerStyle={{ padding: 18 }}>
        <View style={styles.statsRow}>
          <View style={styles.statBox}><Text style={styles.statVal}>58</Text><Text style={styles.statLabel}>Trips</Text></View>
          <View style={styles.statBox}><Text style={styles.statVal}>97%</Text><Text style={styles.statLabel}>Acceptance</Text></View>
          <View style={styles.statBox}><Text style={[styles.statVal, { color: colors.pink }]}>4.97★</Text><Text style={styles.statLabel}>Rating</Text></View>
        </View>

        <Text style={styles.sectionLabel}>RECENT TRIPS</Text>

        <View style={styles.card}>
          {DRIVER_TRIP_HISTORY.map((t, i) => (
            <View key={t.id} style={[styles.tripRow, i === DRIVER_TRIP_HISTORY.length - 1 && { borderBottomWidth: 0 }]}>
              <View style={styles.badge}><Text style={styles.badgeText}>{t.rideType}</Text></View>
              <Text style={styles.tripRoute}>{t.route}</Text>
              <Text style={styles.tripEarn}>₦{t.earn.toLocaleString()}</Text>
            </View>
          ))}
        </View>

        <TouchableOpacity style={styles.withdrawBtn} activeOpacity={0.85}>
          <Text style={styles.withdrawText}>Withdraw Earnings</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: { paddingTop: 54, paddingBottom: 26, paddingHorizontal: 18, position: 'relative', overflow: 'hidden' },
  blob: { position: 'absolute', top: -40, right: -40, width: 160, height: 160, borderRadius: 80, backgroundColor: 'rgba(255,255,255,0.06)' },
  weekLabel: { fontSize: 11, color: 'rgba(255,255,255,0.6)', fontFamily: font.bold, letterSpacing: 0.5 },
  weekValue: { fontSize: 32, fontFamily: font.extrabold, color: '#fff', letterSpacing: -1, marginTop: 4 },
  miniLabel: { fontSize: 11, color: 'rgba(255,255,255,0.6)' },
  miniValue: { fontSize: 15, fontFamily: font.bold, color: 'rgba(255,255,255,0.85)' },
  upPill: { backgroundColor: 'rgba(16,185,129,0.25)', borderRadius: 14, paddingHorizontal: 9, paddingVertical: 3, alignSelf: 'flex-start' },
  upText: { fontSize: 11, fontFamily: font.bold, color: '#6EE7B7' },
  barChart: { flexDirection: 'row', alignItems: 'flex-end', gap: 5, height: 60, marginTop: 16 },
  barCol: { flex: 1, alignItems: 'center', justifyContent: 'flex-end', height: '100%', gap: 4 },
  bar: { width: '100%', borderRadius: 5, backgroundColor: 'rgba(255,255,255,0.2)' },
  barActive: { backgroundColor: '#fff' },
  barLabel: { fontSize: 9, color: 'rgba(255,255,255,0.5)', fontFamily: font.semibold },
  barLabelActive: { color: '#fff', fontFamily: font.bold },
  surface: { flex: 1, backgroundColor: colors.bg, marginTop: -16, borderTopLeftRadius: 28, borderTopRightRadius: 28 },
  statsRow: { flexDirection: 'row', gap: 10, marginBottom: 18 },
  statBox: { flex: 1, backgroundColor: '#fff', borderRadius: 14, paddingVertical: 12, alignItems: 'center' },
  statVal: { fontSize: 16, fontFamily: font.extrabold, color: colors.text },
  statLabel: { fontSize: 10, color: colors.textMuted, marginTop: 2, fontFamily: font.medium },
  sectionLabel: { fontSize: 12, fontFamily: font.bold, color: colors.textMuted, letterSpacing: 0.5, marginBottom: 10 },
  card: { backgroundColor: '#fff', borderRadius: 16, paddingHorizontal: 14 },
  tripRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 11, borderBottomWidth: 1, borderBottomColor: 'rgba(0,0,0,0.05)' },
  badge: { backgroundColor: 'rgba(192,84,122,0.1)', borderRadius: 20, paddingHorizontal: 8, paddingVertical: 3 },
  badgeText: { fontSize: 9, color: colors.pink, fontFamily: font.bold },
  tripRoute: { flex: 1, fontSize: 12, color: colors.text, fontFamily: font.medium },
  tripEarn: { fontSize: 13, fontFamily: font.bold, color: colors.success },
  withdrawBtn: { borderWidth: 1.5, borderColor: colors.purple, borderRadius: 16, paddingVertical: 14, alignItems: 'center', marginTop: 16, backgroundColor: 'rgba(124,63,160,0.05)' },
  withdrawText: { color: colors.purple, fontSize: 13, fontFamily: font.bold },
});
