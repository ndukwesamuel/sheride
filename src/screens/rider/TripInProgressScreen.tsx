import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ACTIVE_DRIVER } from '../../utils/dummyData';
import { useRideStore } from '../../store/rideStore';
import { useWalletStore } from '../../store/walletStore';
import { colors, font } from '../../utils/theme';

export default function TripInProgressScreen() {
  const navigation = useNavigation<any>();
  const completeTrip = useRideStore((s) => s.completeTrip);
  const deductFare = useWalletStore((s) => s.deductFare);
  const [eta, setEta] = useState(18);

  useEffect(() => {
    const interval = setInterval(() => {
      setEta((prev) => (prev > 1 ? prev - 1 : prev));
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  const endTrip = () => {
    deductFare(2400, 'Ride — Ikeja City Mall');
    completeTrip();
    navigation.replace('TripCompleted');
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <View style={styles.mapArea}>
        <View style={styles.roadH1} />
        <View style={styles.roadH2} />
        <View style={styles.roadV} />
        <View style={styles.pinDriver}><Text style={{ fontSize: 13 }}>🚗</Text></View>
        <View style={styles.pinDest}><Text style={{ fontSize: 13 }}>🏁</Text></View>

        <TouchableOpacity style={styles.sosFab} onPress={() => navigation.navigate('SOS')}>
          <Text style={{ fontSize: 15 }}>🆘</Text>
        </TouchableOpacity>
        <View style={styles.headerBubble}>
          <Text style={styles.headerTitle}>On your way to destination</Text>
          <Text style={styles.headerEta}>ETA: {eta} min</Text>
        </View>
      </View>

      <View style={styles.sheet}>
        <View style={styles.sheetHandle} />
        <View style={styles.row}>
          <View>
            <Text style={styles.label}>DESTINATION</Text>
            <Text style={styles.dest}>Ikeja City Mall</Text>
          </View>
          <View style={styles.etaBox}>
            <Text style={styles.etaNum}>{eta}</Text>
            <Text style={styles.etaUnit}>min</Text>
          </View>
        </View>

        <View style={styles.sep} />

        <View style={styles.driverRow}>
          <View style={styles.avatar}><Text style={styles.avatarText}>{ACTIVE_DRIVER.initials}</Text></View>
          <View style={{ flex: 1 }}>
            <Text style={styles.driverName}>{ACTIVE_DRIVER.name}</Text>
            <Text style={styles.driverPlate}>{ACTIVE_DRIVER.plate}</Text>
          </View>
          <Text style={{ fontSize: 20 }}>📞</Text>
          <Text style={{ fontSize: 20 }}>💬</Text>
        </View>

        <TouchableOpacity onPress={endTrip} style={styles.endBtn} activeOpacity={0.85}>
          <Text style={styles.endText}>End Trip (Demo)</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mapArea: { flex: 1, backgroundColor: '#F5E8EF', position: 'relative', overflow: 'hidden' },
  roadH1: { position: 'absolute', top: '28%', left: 0, right: 0, height: 9, backgroundColor: 'rgba(255,255,255,0.7)' },
  roadH2: { position: 'absolute', top: '57%', left: 0, right: 0, height: 9, backgroundColor: 'rgba(255,255,255,0.7)' },
  roadV: { position: 'absolute', left: '37%', top: 0, bottom: 0, width: 9, backgroundColor: 'rgba(255,255,255,0.7)' },
  pinDriver: {
    position: 'absolute', top: '52%', left: '32%', width: 28, height: 28, borderRadius: 14,
    backgroundColor: colors.purple, borderWidth: 2.5, borderColor: '#fff', alignItems: 'center', justifyContent: 'center',
  },
  pinDest: {
    position: 'absolute', top: '19%', left: '55%', width: 28, height: 28, borderRadius: 14,
    backgroundColor: colors.darkPurple, borderWidth: 2.5, borderColor: '#fff', alignItems: 'center', justifyContent: 'center',
  },
  sosFab: {
    position: 'absolute', top: 50, right: 16, width: 40, height: 40, borderRadius: 20,
    backgroundColor: colors.error, alignItems: 'center', justifyContent: 'center',
  },
  headerBubble: {
    position: 'absolute', top: 50, left: '50%', marginLeft: -110, width: 220,
    backgroundColor: '#fff', borderRadius: 16, paddingVertical: 9, alignItems: 'center',
  },
  headerTitle: { fontSize: 12, fontFamily: font.bold, color: colors.text },
  headerEta: { fontSize: 11, color: colors.pink, fontFamily: font.semibold, marginTop: 2 },
  sheet: { backgroundColor: '#fff', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 18 },
  sheetHandle: { width: 40, height: 4, borderRadius: 2, backgroundColor: '#E0D4E8', alignSelf: 'center', marginBottom: 14 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  label: { fontSize: 11, color: colors.textMuted, fontFamily: font.semibold, textTransform: 'uppercase', letterSpacing: 0.5 },
  dest: { fontSize: 17, fontFamily: font.extrabold, color: colors.text, letterSpacing: -0.3, marginTop: 2 },
  etaBox: { backgroundColor: colors.pink, borderRadius: 16, paddingHorizontal: 16, paddingVertical: 10, alignItems: 'center' },
  etaNum: { fontSize: 22, fontFamily: font.extrabold, color: '#fff', lineHeight: 24 },
  etaUnit: { fontSize: 10, color: 'rgba(255,255,255,0.8)' },
  sep: { height: 1, backgroundColor: 'rgba(0,0,0,0.06)', marginBottom: 12 },
  driverRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 16 },
  avatar: { width: 36, height: 36, borderRadius: 18, backgroundColor: colors.pink, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#fff', fontSize: 12, fontFamily: font.extrabold },
  driverName: { fontSize: 13, fontFamily: font.bold, color: colors.text },
  driverPlate: { fontSize: 11, color: colors.textMuted, fontFamily: font.medium },
  endBtn: {
    backgroundColor: colors.error, borderRadius: 16, paddingVertical: 14, alignItems: 'center',
    shadowColor: colors.error, shadowOpacity: 0.4, shadowRadius: 18, shadowOffset: { width: 0, height: 6 },
  },
  endText: { color: '#fff', fontSize: 14, fontFamily: font.bold },
});
