import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ACTIVE_DRIVER } from '../../utils/dummyData';
import { useRideStore } from '../../store/rideStore';
import { colors, font } from '../../utils/theme';

export default function DriverConfirmedScreen() {
  const navigation = useNavigation<any>();
  const startTrip = useRideStore((s) => s.startTrip);
  const [shareLocation, setShareLocation] = useState(true);

  const beginTrip = () => {
    startTrip();
    navigation.replace('TripInProgress');
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <View style={styles.mapArea}>
        <View style={styles.roadH} />
        <View style={styles.roadV} />
        <View style={styles.pinYou}><Text style={{ fontSize: 13 }}>📍</Text></View>
        <View style={styles.pinDriver}><Text style={{ fontSize: 13 }}>🚗</Text></View>

        <TouchableOpacity style={styles.sosFab} onPress={() => navigation.navigate('SOS')}>
          <Text style={{ fontSize: 15 }}>🆘</Text>
        </TouchableOpacity>
        <View style={styles.confPill}>
          <Text style={styles.confText}>✓ Female driver confirmed</Text>
        </View>
        <View style={styles.etaBubble}>
          <Text style={styles.etaText}>🕐 Arriving in {ACTIVE_DRIVER.eta} min</Text>
        </View>
      </View>

      <View style={styles.sheet}>
        <View style={styles.sheetHandle} />
        <View style={styles.driverRow}>
          <View style={styles.avatar}><Text style={styles.avatarText}>{ACTIVE_DRIVER.initials}</Text></View>
          <View style={{ flex: 1 }}>
            <Text style={styles.driverName}>{ACTIVE_DRIVER.name}</Text>
            <Text style={styles.driverVehicle}>{ACTIVE_DRIVER.vehicle} · {ACTIVE_DRIVER.plate}</Text>
            <View style={styles.ratingRow}>
              <Text style={styles.stars}>★★★★★</Text>
              <Text style={styles.ratingNum}>{ACTIVE_DRIVER.rating}</Text>
              <View style={styles.pillPink}><Text style={styles.pillPinkText}>Top Driver</Text></View>
              <View style={styles.pillPurple}><Text style={styles.pillPurpleText}>Verified ✓</Text></View>
            </View>
          </View>
        </View>

        <View style={styles.actionsRow}>
          <View style={styles.actionBox}><Text style={{ fontSize: 20 }}>📞</Text><Text style={[styles.actionLabel, { color: colors.pink }]}>Call</Text></View>
          <View style={[styles.actionBox, { backgroundColor: 'rgba(124,63,160,0.07)' }]}><Text style={{ fontSize: 20 }}>💬</Text><Text style={[styles.actionLabel, { color: colors.purple }]}>Chat</Text></View>
          <View style={[styles.actionBox, { backgroundColor: 'rgba(239,68,68,0.07)' }]}><Text style={{ fontSize: 20 }}>🆘</Text><Text style={[styles.actionLabel, { color: colors.error }]}>SOS</Text></View>
        </View>

        <TouchableOpacity
          style={styles.shareRow}
          onPress={() => setShareLocation(!shareLocation)}
          activeOpacity={0.8}
        >
          <Text style={{ fontSize: 20 }}>📤</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.shareTitle}>Share live location</Text>
            <Text style={styles.shareSub}>Let a trusted contact track this ride</Text>
          </View>
          <View style={[styles.toggle, !shareLocation && styles.toggleOff]}>
            <View style={[styles.thumb, !shareLocation && styles.thumbOff]} />
          </View>
        </TouchableOpacity>

        <TouchableOpacity onPress={beginTrip} style={styles.startBtn} activeOpacity={0.85}>
          <Text style={styles.startText}>Driver Arrived — Start Trip</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mapArea: { flex: 1, backgroundColor: '#F5E8EF', position: 'relative', overflow: 'hidden' },
  roadH: { position: 'absolute', top: '42%', left: 0, right: 0, height: 9, backgroundColor: 'rgba(255,255,255,0.7)' },
  roadV: { position: 'absolute', left: '52%', top: 0, bottom: 0, width: 9, backgroundColor: 'rgba(255,255,255,0.7)' },
  pinYou: {
    position: 'absolute', top: '60%', left: '32%', width: 30, height: 30, borderRadius: 15,
    backgroundColor: colors.pink, borderWidth: 2.5, borderColor: '#fff', alignItems: 'center', justifyContent: 'center',
  },
  pinDriver: {
    position: 'absolute', top: '25%', left: '57%', width: 28, height: 28, borderRadius: 14,
    backgroundColor: colors.darkPurple, borderWidth: 2.5, borderColor: '#fff', alignItems: 'center', justifyContent: 'center',
  },
  sosFab: {
    position: 'absolute', top: 50, right: 16, width: 40, height: 40, borderRadius: 20,
    backgroundColor: colors.error, alignItems: 'center', justifyContent: 'center',
  },
  confPill: {
    position: 'absolute', top: 50, left: 16, backgroundColor: colors.darkPurple,
    borderRadius: 20, paddingHorizontal: 14, paddingVertical: 6,
  },
  confText: { color: '#fff', fontSize: 10, fontFamily: font.bold },
  etaBubble: {
    position: 'absolute', bottom: 14, left: '50%', marginLeft: -75, backgroundColor: '#fff',
    borderRadius: 20, paddingHorizontal: 18, paddingVertical: 8,
  },
  etaText: { fontSize: 12, fontFamily: font.bold, color: colors.pink },
  sheet: { backgroundColor: '#fff', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 18 },
  sheetHandle: { width: 40, height: 4, borderRadius: 2, backgroundColor: '#E0D4E8', alignSelf: 'center', marginBottom: 14 },
  driverRow: { flexDirection: 'row', gap: 13, marginBottom: 13 },
  avatar: { width: 48, height: 48, borderRadius: 24, backgroundColor: colors.pink, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#fff', fontSize: 16, fontFamily: font.extrabold },
  driverName: { fontSize: 16, fontFamily: font.extrabold, color: colors.text, letterSpacing: -0.3 },
  driverVehicle: { fontSize: 12, color: colors.textMuted, marginTop: 2, fontFamily: font.medium },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 5, flexWrap: 'wrap' },
  stars: { color: '#F59E0B', fontSize: 11 },
  ratingNum: { fontSize: 12, fontFamily: font.semibold, color: colors.textMuted },
  pillPink: { backgroundColor: 'rgba(192,84,122,0.1)', borderRadius: 20, paddingHorizontal: 9, paddingVertical: 3 },
  pillPinkText: { fontSize: 10, color: colors.pink, fontFamily: font.bold },
  pillPurple: { backgroundColor: 'rgba(124,63,160,0.1)', borderRadius: 20, paddingHorizontal: 9, paddingVertical: 3 },
  pillPurpleText: { fontSize: 10, color: colors.purple, fontFamily: font.bold },
  actionsRow: { flexDirection: 'row', gap: 8, marginBottom: 11 },
  actionBox: { flex: 1, backgroundColor: 'rgba(192,84,122,0.07)', borderRadius: 14, paddingVertical: 10, alignItems: 'center' },
  actionLabel: { fontSize: 10, fontFamily: font.bold, marginTop: 3 },
  shareRow: {
    backgroundColor: 'rgba(192,84,122,0.05)', borderRadius: 14, padding: 13,
    flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 14,
  },
  shareTitle: { fontSize: 13, fontFamily: font.bold, color: colors.text },
  shareSub: { fontSize: 11, color: colors.textMuted, marginTop: 1, fontFamily: font.medium },
  toggle: { width: 46, height: 27, borderRadius: 14, backgroundColor: colors.pink, position: 'relative' },
  toggleOff: { backgroundColor: '#D0C0D8' },
  thumb: { width: 21, height: 21, borderRadius: 11, backgroundColor: '#fff', position: 'absolute', top: 3, right: 3 },
  thumbOff: { right: undefined, left: 3 },
  startBtn: {
    backgroundColor: colors.pink, borderRadius: 16, paddingVertical: 15, alignItems: 'center',
    shadowColor: colors.pink, shadowOpacity: 0.4, shadowRadius: 20, shadowOffset: { width: 0, height: 6 },
  },
  startText: { color: '#fff', fontSize: 14, fontFamily: font.bold },
});
