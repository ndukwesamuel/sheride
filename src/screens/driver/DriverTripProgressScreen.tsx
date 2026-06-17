import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { RIDER } from '../../utils/dummyData';
import { colors, font } from '../../utils/theme';

export default function DriverTripProgressScreen() {
  const navigation = useNavigation<any>();
  const [eta, setEta] = useState(18);

  useEffect(() => {
    const interval = setInterval(() => setEta((p) => (p > 1 ? p - 1 : p)), 1500);
    return () => clearInterval(interval);
  }, []);

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <View style={styles.topBar}>
        <View style={styles.topRow}>
          <View>
            <Text style={styles.topLabel}>Trip in progress</Text>
            <Text style={styles.topDest}>Ikeja City Mall</Text>
          </View>
          <View style={styles.etaBadge}><Text style={styles.etaBadgeText}>{eta} min</Text></View>
        </View>
      </View>

      <View style={styles.mapArea}>
        <View style={styles.roadH1} />
        <View style={styles.roadH2} />
        <View style={styles.roadV} />
        <View style={styles.driverPin}><Text style={{ fontSize: 13 }}>🚗</Text></View>
        <View style={styles.destPin}><Text style={{ fontSize: 13 }}>🏁</Text></View>
      </View>

      <View style={styles.sheet}>
        <View style={styles.handle} />
        <View style={styles.riderRow}>
          <View style={styles.avatar}><Text style={styles.avatarText}>{RIDER.initials}</Text></View>
          <View style={{ flex: 1 }}>
            <Text style={styles.riderName}>{RIDER.name}</Text>
            <Text style={styles.riderRoute}>Victoria Island → Ikeja City Mall</Text>
          </View>
          <Text style={{ fontSize: 18 }}>💬</Text>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statBox}><Text style={[styles.statVal, { color: colors.purple }]}>{eta} min</Text><Text style={styles.statLabel}>ETA</Text></View>
          <View style={styles.statBox}><Text style={styles.statVal}>4.1 km</Text><Text style={styles.statLabel}>Left</Text></View>
          <View style={styles.statBox}><Text style={[styles.statVal, { color: colors.pink }]}>₦2,400</Text><Text style={styles.statLabel}>Fare</Text></View>
        </View>

        <TouchableOpacity onPress={() => navigation.replace('TripSummary')} style={styles.endBtn} activeOpacity={0.85}>
          <Text style={styles.endText}>End Trip</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  topBar: { backgroundColor: colors.pink, paddingTop: 50, paddingBottom: 12, paddingHorizontal: 16 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  topLabel: { fontSize: 11, color: 'rgba(255,255,255,0.65)' },
  topDest: { fontSize: 16, fontFamily: font.extrabold, color: '#fff' },
  etaBadge: { backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 5 },
  etaBadgeText: { fontSize: 11, fontFamily: font.bold, color: '#fff' },
  mapArea: { flex: 1, backgroundColor: '#F5E8EF', position: 'relative', overflow: 'hidden' },
  roadH1: { position: 'absolute', top: '42%', left: 0, right: 0, height: 9, backgroundColor: 'rgba(255,255,255,0.7)' },
  roadH2: { position: 'absolute', top: '66%', left: 0, right: 0, height: 9, backgroundColor: 'rgba(255,255,255,0.7)' },
  roadV: { position: 'absolute', left: '48%', top: 0, bottom: 0, width: 9, backgroundColor: 'rgba(255,255,255,0.7)' },
  driverPin: { position: 'absolute', top: '38%', left: '43%', width: 28, height: 28, borderRadius: 14, backgroundColor: colors.pink, borderWidth: 2.5, borderColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  destPin: { position: 'absolute', top: '18%', left: '64%', width: 28, height: 28, borderRadius: 14, backgroundColor: colors.darkPurple, borderWidth: 2.5, borderColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  sheet: { backgroundColor: '#fff', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 18 },
  handle: { width: 40, height: 4, borderRadius: 2, backgroundColor: '#E0D4E8', alignSelf: 'center', marginBottom: 14 },
  riderRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 14 },
  avatar: { width: 36, height: 36, borderRadius: 18, backgroundColor: colors.pink, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#fff', fontSize: 12, fontFamily: font.extrabold },
  riderName: { fontSize: 13, fontFamily: font.bold, color: colors.text },
  riderRoute: { fontSize: 11, color: colors.textMuted, fontFamily: font.medium },
  statsRow: { flexDirection: 'row', gap: 10, marginBottom: 14 },
  statBox: { flex: 1, backgroundColor: colors.bg, borderRadius: 14, padding: 12, alignItems: 'center' },
  statVal: { fontSize: 16, fontFamily: font.extrabold, color: colors.text },
  statLabel: { fontSize: 10, color: colors.textMuted, marginTop: 2, fontFamily: font.medium },
  endBtn: { backgroundColor: colors.success, borderRadius: 15, paddingVertical: 14, alignItems: 'center' },
  endText: { color: '#fff', fontSize: 14, fontFamily: font.bold },
});
