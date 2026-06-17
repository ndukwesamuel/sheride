import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { RIDER, DRIVER_EARNINGS } from '../../utils/dummyData';
import { colors, font } from '../../utils/theme';

export default function TripSummaryScreen() {
  const navigation = useNavigation<any>();
  const [rating, setRating] = useState(5);

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <ScrollView contentContainerStyle={{ alignItems: 'center', padding: 20, paddingTop: 50 }}>
        <Text style={{ fontSize: 44 }}>✅</Text>
        <Text style={styles.title}>Trip Complete!</Text>
        <Text style={styles.amount}>₦2,400</Text>
        <Text style={styles.amountSub}>Added to your earnings</Text>

        <View style={styles.statsCard}>
          <View style={styles.statItem}><Text style={styles.statVal}>12.4</Text><Text style={styles.statLabel}>km</Text></View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}><Text style={styles.statVal}>28</Text><Text style={styles.statLabel}>min</Text></View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}><Text style={[styles.statVal, { color: colors.pink }]}>4.97★</Text><Text style={styles.statLabel}>Your Avg</Text></View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Fare Breakdown</Text>
          <Row label="Trip fare" value="₦2,400" />
          <Row label="SheDrive fee (15%)" value="- ₦360" valueColor={colors.error} />
          <View style={styles.sep} />
          <View style={styles.rowBetween}>
            <Text style={styles.totalLabel}>Your earnings</Text>
            <Text style={styles.totalValue}>₦2,040</Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Rate your rider</Text>
          <View style={styles.riderRow}>
            <View style={styles.avatar}><Text style={styles.avatarText}>{RIDER.initials}</Text></View>
            <Text style={styles.riderName}>{RIDER.name}</Text>
          </View>
          <View style={styles.starsRow}>
            {[1, 2, 3, 4, 5].map((s) => (
              <TouchableOpacity key={s} onPress={() => setRating(s)}>
                <Text style={{ fontSize: 28, color: s <= rating ? '#F59E0B' : '#E0D4E8' }}>★</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.totalCard}>
          <Text style={styles.totalCardLabel}>TODAY'S TOTAL</Text>
          <Text style={styles.totalCardValue}>₦{DRIVER_EARNINGS.today.toLocaleString()}</Text>
        </View>

        <TouchableOpacity onPress={() => navigation.navigate('DriverHomeMain')} style={styles.doneBtn} activeOpacity={0.85}>
          <Text style={styles.doneText}>Done — Back to Home</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

function Row({ label, value, valueColor }: { label: string; value: string; valueColor?: string }) {
  return (
    <View style={styles.rowBetween}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={[styles.rowValue, valueColor && { color: valueColor }]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 22, fontFamily: font.extrabold, color: colors.text, marginTop: 4, letterSpacing: -0.4 },
  amount: { fontSize: 32, fontFamily: font.extrabold, color: colors.text, marginTop: 8 },
  amountSub: { fontSize: 12, color: colors.textMuted, fontFamily: font.medium },
  statsCard: { flexDirection: 'row', backgroundColor: '#fff', borderRadius: 18, padding: 16, marginTop: 18, width: '100%', justifyContent: 'space-around' },
  statItem: { alignItems: 'center' },
  statVal: { fontSize: 20, fontFamily: font.extrabold, color: colors.text },
  statLabel: { fontSize: 11, color: colors.textMuted, marginTop: 2, fontFamily: font.medium },
  statDivider: { width: 1, backgroundColor: 'rgba(0,0,0,0.06)' },
  card: { backgroundColor: '#fff', borderRadius: 18, padding: 16, marginTop: 12, width: '100%' },
  cardTitle: { fontSize: 13, fontFamily: font.bold, color: colors.text, marginBottom: 11 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 5 },
  rowLabel: { fontSize: 13, color: colors.textMuted, fontFamily: font.medium },
  rowValue: { fontSize: 13, fontFamily: font.semibold, color: colors.text },
  sep: { height: 1, backgroundColor: 'rgba(0,0,0,0.06)', marginVertical: 4 },
  totalLabel: { fontSize: 15, fontFamily: font.extrabold, color: colors.text },
  totalValue: { fontSize: 17, fontFamily: font.extrabold, color: colors.success },
  riderRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 11, justifyContent: 'center' },
  avatar: { width: 36, height: 36, borderRadius: 18, backgroundColor: colors.pink, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#fff', fontSize: 12, fontFamily: font.extrabold },
  riderName: { fontSize: 14, fontFamily: font.bold, color: colors.text },
  starsRow: { flexDirection: 'row', justifyContent: 'center', gap: 8 },
  totalCard: { backgroundColor: 'rgba(16,185,129,0.08)', borderWidth: 1, borderColor: 'rgba(16,185,129,0.2)', borderRadius: 16, padding: 14, marginTop: 14, width: '100%' },
  totalCardLabel: { fontSize: 11, color: colors.success, fontFamily: font.bold, letterSpacing: 0.5 },
  totalCardValue: { fontSize: 26, fontFamily: font.extrabold, color: colors.success, letterSpacing: -1, marginTop: 2 },
  doneBtn: { backgroundColor: colors.pink, borderRadius: 16, paddingVertical: 15, alignItems: 'center', marginTop: 18, width: '100%' },
  doneText: { color: '#fff', fontSize: 14, fontFamily: font.bold },
});
