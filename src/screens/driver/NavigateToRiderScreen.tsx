import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { RIDER } from '../../utils/dummyData';
import { colors, font } from '../../utils/theme';

export default function NavigateToRiderScreen() {
  const navigation = useNavigation<any>();

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <View style={styles.topBar}>
        <View style={styles.topRow}>
          <View>
            <Text style={styles.topLabel}>Picking up</Text>
            <Text style={styles.topRider}>{RIDER.name}</Text>
          </View>
          <View style={styles.callBadge}><Text style={styles.callText}>📞 Call</Text></View>
        </View>
        <View style={styles.addrBox}>
          <Text style={styles.addrText}>📍 Victoria Island, Lagos · <Text style={{ fontFamily: font.bold, color: '#fff' }}>8 min away</Text></Text>
        </View>
      </View>

      <View style={styles.mapArea}>
        <View style={styles.roadH} />
        <View style={styles.roadV} />
        <View style={styles.driverPin}><Text style={{ fontSize: 13 }}>🚗</Text></View>
        <View style={styles.riderPin}><Text style={{ fontSize: 13 }}>📍</Text></View>
        <View style={styles.dashLine} />
      </View>

      <View style={styles.sheet}>
        <View style={styles.handle} />
        <View style={styles.statsRow}>
          <View style={styles.statBox}><Text style={[styles.statVal, { color: colors.purple }]}>8 min</Text><Text style={styles.statLabel}>ETA</Text></View>
          <View style={styles.statBox}><Text style={styles.statVal}>3.2 km</Text><Text style={styles.statLabel}>Distance</Text></View>
          <View style={styles.statBox}><Text style={[styles.statVal, { color: colors.pink }]}>₦2,400</Text><Text style={styles.statLabel}>Fare</Text></View>
        </View>

        <TouchableOpacity onPress={() => navigation.replace('DriverTripProgress')} style={styles.arriveBtn} activeOpacity={0.85}>
          <Text style={styles.arriveText}>I've Arrived at Pickup</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  topBar: { backgroundColor: colors.purple, paddingTop: 50, paddingBottom: 12, paddingHorizontal: 16 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  topLabel: { fontSize: 11, color: 'rgba(255,255,255,0.6)' },
  topRider: { fontSize: 16, fontFamily: font.extrabold, color: '#fff' },
  callBadge: { backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 5 },
  callText: { fontSize: 11, fontFamily: font.bold, color: '#fff' },
  addrBox: { backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 11, padding: 10 },
  addrText: { fontSize: 12, color: 'rgba(255,255,255,0.85)' },
  mapArea: { flex: 1, backgroundColor: '#F5E8EF', position: 'relative', overflow: 'hidden' },
  roadH: { position: 'absolute', top: '48%', left: 0, right: 0, height: 9, backgroundColor: 'rgba(255,255,255,0.7)' },
  roadV: { position: 'absolute', left: '44%', top: 0, bottom: 0, width: 9, backgroundColor: 'rgba(255,255,255,0.7)' },
  driverPin: { position: 'absolute', top: '61%', left: '37%', width: 30, height: 30, borderRadius: 15, backgroundColor: colors.purple, borderWidth: 2.5, borderColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  riderPin: { position: 'absolute', top: '29%', left: '57%', width: 28, height: 28, borderRadius: 14, backgroundColor: colors.pink, borderWidth: 2.5, borderColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  dashLine: { position: 'absolute', top: '37%', left: '42%', width: 57, height: 34, borderTopWidth: 2.5, borderRightWidth: 2.5, borderColor: 'rgba(124,63,160,0.6)', borderStyle: 'dashed', borderTopRightRadius: 10 },
  sheet: { backgroundColor: '#fff', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 18 },
  handle: { width: 40, height: 4, borderRadius: 2, backgroundColor: '#E0D4E8', alignSelf: 'center', marginBottom: 14 },
  statsRow: { flexDirection: 'row', gap: 10, marginBottom: 14 },
  statBox: { flex: 1, backgroundColor: colors.bg, borderRadius: 14, padding: 12, alignItems: 'center' },
  statVal: { fontSize: 16, fontFamily: font.extrabold, color: colors.text },
  statLabel: { fontSize: 10, color: colors.textMuted, marginTop: 2, fontFamily: font.medium },
  arriveBtn: { backgroundColor: colors.pink, borderRadius: 16, paddingVertical: 15, alignItems: 'center' },
  arriveText: { color: '#fff', fontSize: 14, fontFamily: font.bold },
});
