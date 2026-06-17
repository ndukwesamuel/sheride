import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { RIDER } from '../../utils/dummyData';
import { colors, font } from '../../utils/theme';

export default function IncomingRequestScreen() {
  const navigation = useNavigation<any>();
  const [countdown, setCountdown] = useState(15);

  useEffect(() => {
    const interval = setInterval(() => {
      setCountdown((c) => {
        if (c <= 1) {
          navigation.goBack();
          return 0;
        }
        return c - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const accept  = () => navigation.replace('NavigateToRider');
  const decline = () => navigation.goBack();

  return (
    <View style={{ flex: 1, backgroundColor: '#1A0A1E' }}>
      <View style={styles.mapArea}>
        <View style={styles.roadH} />
        <View style={styles.roadV} />
        <View style={styles.driverPin}><Text style={{ fontSize: 13 }}>🚗</Text></View>
        <View style={styles.riderPin}><Text style={{ fontSize: 13 }}>📍</Text></View>
        <View style={styles.distBubble}><Text style={styles.distText}>3.2 km away · 8 min</Text></View>
      </View>

      <View style={styles.sheet}>
        <View style={styles.topRow}>
          <View style={styles.handle} />
          <View style={styles.countdownCircle}>
            <Text style={styles.countdownText}>{countdown}</Text>
          </View>
        </View>

        <Text style={styles.title}>New Ride Request</Text>

        <View style={styles.riderCard}>
          <View style={styles.avatar}><Text style={styles.avatarText}>{RIDER.initials}</Text></View>
          <View style={{ flex: 1 }}>
            <Text style={styles.riderName}>{RIDER.name}</Text>
            <View style={{ flexDirection: 'row', gap: 4, marginTop: 2 }}>
              <Text style={styles.stars}>★★★★★</Text>
              <Text style={styles.ratingLabel}>Rider rating</Text>
            </View>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={styles.earnAmount}>₦2,040</Text>
            <Text style={styles.earnLabel}>SheSolo</Text>
          </View>
        </View>

        <View style={styles.routeBox}>
          <View style={styles.routeItem}>
            <View style={styles.dotPink} />
            <Text style={styles.routeText}>Victoria Island</Text>
          </View>
          <View style={styles.routeLine} />
          <View style={styles.routeItem}>
            <View style={styles.dotPurple} />
            <Text style={styles.routeText}>Ikeja City Mall</Text>
          </View>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.infoText}>12.4 km · ~28 min</Text>
          <Text style={styles.earnHighlight}>₦2,040 <Text style={styles.earnSmall}>earn</Text></Text>
        </View>

        <View style={styles.btnRow}>
          <TouchableOpacity onPress={decline} style={styles.declineBtn} activeOpacity={0.8}>
            <Text style={styles.declineText}>Decline</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={accept} style={styles.acceptBtn} activeOpacity={0.85}>
            <Text style={styles.acceptText}>Accept ✓</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mapArea: { height: 190, backgroundColor: '#F5E8EF', position: 'relative', overflow: 'hidden' },
  roadH: { position: 'absolute', top: '40%', left: 0, right: 0, height: 9, backgroundColor: 'rgba(255,255,255,0.7)' },
  roadV: { position: 'absolute', left: '52%', top: 0, bottom: 0, width: 9, backgroundColor: 'rgba(255,255,255,0.7)' },
  driverPin: { position: 'absolute', top: '56%', left: '43%', width: 28, height: 28, borderRadius: 14, backgroundColor: colors.purple, borderWidth: 2.5, borderColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  riderPin: { position: 'absolute', top: '24%', left: '61%', width: 28, height: 28, borderRadius: 14, backgroundColor: colors.pink, borderWidth: 2.5, borderColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  distBubble: { position: 'absolute', top: 46, left: '50%', marginLeft: -75, backgroundColor: '#fff', borderRadius: 14, paddingHorizontal: 14, paddingVertical: 7 },
  distText: { fontSize: 11, fontFamily: font.bold, color: colors.text },
  sheet: { flex: 1, backgroundColor: '#fff', borderTopLeftRadius: 22, borderTopRightRadius: 22, padding: 18 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  handle: { width: 36, height: 4, borderRadius: 2, backgroundColor: '#E0D4E8' },
  countdownCircle: { width: 44, height: 44, borderRadius: 22, borderWidth: 3, borderColor: colors.pink, alignItems: 'center', justifyContent: 'center' },
  countdownText: { fontSize: 16, fontFamily: font.extrabold, color: colors.pink },
  title: { fontSize: 18, fontFamily: font.extrabold, color: colors.text, letterSpacing: -0.3, marginBottom: 13 },
  riderCard: { backgroundColor: 'rgba(192,84,122,0.06)', borderWidth: 1, borderColor: 'rgba(192,84,122,0.12)', borderRadius: 16, padding: 14, flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 14 },
  avatar: { width: 36, height: 36, borderRadius: 18, backgroundColor: colors.pink, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#fff', fontSize: 13, fontFamily: font.extrabold },
  riderName: { fontSize: 14, fontFamily: font.bold, color: colors.text },
  stars: { color: '#F59E0B', fontSize: 11 },
  ratingLabel: { fontSize: 11, color: colors.textMuted, fontFamily: font.medium },
  earnAmount: { fontSize: 16, fontFamily: font.extrabold, color: colors.success },
  earnLabel: { fontSize: 11, color: colors.textMuted, fontFamily: font.medium },
  routeBox: { backgroundColor: colors.bg, borderRadius: 14, padding: 13, marginBottom: 14 },
  routeItem: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  dotPink: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.pink },
  dotPurple: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.purple },
  routeText: { fontSize: 13, color: colors.text, fontFamily: font.medium },
  routeLine: { width: 2, height: 12, backgroundColor: 'rgba(192,84,122,0.3)', marginLeft: 3, marginVertical: 4 },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: colors.bg, borderRadius: 14, padding: 13, marginBottom: 14 },
  infoText: { fontSize: 13, color: colors.textMuted, fontFamily: font.semibold },
  earnHighlight: { fontSize: 18, fontFamily: font.extrabold, color: colors.success },
  earnSmall: { fontSize: 11, fontFamily: font.semibold, color: colors.textMuted },
  btnRow: { flexDirection: 'row', gap: 10 },
  declineBtn: { flex: 1, backgroundColor: 'rgba(239,68,68,0.08)', borderWidth: 1.5, borderColor: 'rgba(239,68,68,0.2)', borderRadius: 16, paddingVertical: 14, alignItems: 'center' },
  declineText: { color: colors.error, fontSize: 14, fontFamily: font.bold },
  acceptBtn: { flex: 2, backgroundColor: colors.pink, borderRadius: 16, paddingVertical: 14, alignItems: 'center' },
  acceptText: { color: '#fff', fontSize: 14, fontFamily: font.bold },
});
