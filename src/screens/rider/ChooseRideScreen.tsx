import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { RIDE_TYPES } from '../../utils/dummyData';
import { useRideStore } from '../../store/rideStore';
import { colors, font } from '../../utils/theme';

export default function ChooseRideScreen() {
  const navigation = useNavigation<any>();
  const destination = useRideStore((s) => s.destination);
  const setRideType  = useRideStore((s) => s.setRideType);
  const [selected, setSelected] = useState('solo');

  const distanceKm = 12.4;

  const fareFor = (ride: typeof RIDE_TYPES[0]) =>
    Math.round(ride.baseFare + ride.pricePerKm * distanceKm * 0.1 + ride.serviceFee * 0);

  const continueBooking = () => {
    setRideType(selected);
    navigation.navigate('ConfirmBooking', { rideTypeId: selected });
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <View style={styles.mapArea}>
        <View style={styles.roadH} />
        <View style={styles.roadV} />
        <View style={[styles.pinYou]}><Text style={{ fontSize: 13 }}>📍</Text></View>
        <View style={[styles.pinDest]}><Text style={{ fontSize: 13 }}>🏁</Text></View>
        <View style={styles.dashLine} />

        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backArrow}>‹</Text>
        </TouchableOpacity>
        <View style={styles.distBubble}>
          <Text style={styles.distText}>{distanceKm} km · 18 min</Text>
        </View>
      </View>

      <ScrollView style={styles.sheet} contentContainerStyle={{ paddingBottom: 24 }}>
        <View style={styles.routeRow}>
          <Text style={styles.routeText}>VI Lagos → {destination?.name ?? 'Destination'}</Text>
        </View>

        {RIDE_TYPES.map((ride) => {
          const isSel = selected === ride.id;
          return (
            <TouchableOpacity
              key={ride.id}
              style={[styles.rideOpt, isSel && styles.rideOptSel]}
              onPress={() => setSelected(ride.id)}
              activeOpacity={0.8}
            >
              <View style={styles.rideIconBox}>
                <Text style={{ fontSize: 21 }}>{ride.icon}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.rideName}>{ride.name}</Text>
                <Text style={styles.rideDesc}>{ride.description} · {ride.eta} min</Text>
              </View>
              <Text style={[styles.ridePrice, isSel && { color: colors.pink }]}>
                ₦{fareFor(ride).toLocaleString()}
              </Text>
            </TouchableOpacity>
          );
        })}

        <TouchableOpacity onPress={continueBooking} style={styles.confirmBtn} activeOpacity={0.85}>
          <Text style={styles.confirmText}>Confirm Pickup</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  mapArea: { height: 200, backgroundColor: '#F5E8EF', position: 'relative', overflow: 'hidden' },
  roadH: { position: 'absolute', top: '40%', left: 0, right: 0, height: 9, backgroundColor: 'rgba(255,255,255,0.7)' },
  roadV: { position: 'absolute', left: '47%', top: 0, bottom: 0, width: 9, backgroundColor: 'rgba(255,255,255,0.7)' },
  pinYou: {
    position: 'absolute', top: '58%', left: '28%', width: 30, height: 30, borderRadius: 15,
    backgroundColor: colors.pink, borderWidth: 2.5, borderColor: '#fff', alignItems: 'center', justifyContent: 'center',
  },
  pinDest: {
    position: 'absolute', top: '17%', left: '59%', width: 28, height: 28, borderRadius: 14,
    backgroundColor: colors.darkPurple, borderWidth: 2.5, borderColor: '#fff', alignItems: 'center', justifyContent: 'center',
  },
  dashLine: {
    position: 'absolute', top: '25%', left: '33%', width: 88, height: 44,
    borderTopWidth: 2.5, borderRightWidth: 2.5, borderColor: 'rgba(192,84,122,0.55)',
    borderStyle: 'dashed', borderTopRightRadius: 12,
  },
  backBtn: {
    position: 'absolute', top: 46, left: 14, width: 34, height: 34, borderRadius: 17,
    backgroundColor: 'rgba(255,255,255,0.9)', alignItems: 'center', justifyContent: 'center',
  },
  backArrow: { fontSize: 18, fontFamily: font.bold, color: colors.text },
  distBubble: {
    position: 'absolute', top: 46, right: 14, backgroundColor: '#fff', borderRadius: 14,
    paddingHorizontal: 13, paddingVertical: 7,
  },
  distText: { fontSize: 10, fontFamily: font.bold, color: colors.text },
  sheet: { flex: 1, backgroundColor: '#fff', padding: 16 },
  routeRow: { marginBottom: 14 },
  routeText: { fontSize: 12, fontFamily: font.semibold, color: colors.textMuted },
  rideOpt: {
    flexDirection: 'row', alignItems: 'center', gap: 11, padding: 13, borderRadius: 15,
    borderWidth: 1.5, borderColor: 'rgba(0,0,0,0.07)', marginBottom: 10, backgroundColor: '#fff',
  },
  rideOptSel: { borderColor: colors.pink, backgroundColor: colors.bgInputFocus },
  rideIconBox: {
    width: 44, height: 44, borderRadius: 14, backgroundColor: 'rgba(192,84,122,0.1)',
    alignItems: 'center', justifyContent: 'center',
  },
  rideName: { fontSize: 14, fontFamily: font.bold, color: colors.text },
  rideDesc: { fontSize: 11, color: colors.textMuted, marginTop: 2, fontFamily: font.medium },
  ridePrice: { fontSize: 16, fontFamily: font.extrabold, color: colors.textMuted },
  confirmBtn: {
    backgroundColor: colors.pink, borderRadius: 16, paddingVertical: 15, alignItems: 'center', marginTop: 6,
    shadowColor: colors.pink, shadowOpacity: 0.4, shadowRadius: 20, shadowOffset: { width: 0, height: 6 },
  },
  confirmText: { color: '#fff', fontSize: 14, fontFamily: font.bold },
});
