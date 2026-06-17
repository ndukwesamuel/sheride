import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAuthStore } from '../../store/authStore';
import { DRIVER_EARNINGS } from '../../utils/dummyData';
import { colors, font } from '../../utils/theme';

export default function DriverHomeScreen() {
  const navigation = useNavigation<any>();
  const driver = useAuthStore((s) => s.driver);
  const [online, setOnline] = useState(true);

  const goOnline = () => {
    setOnline(!online);
    if (!online) return;
    // Simulate an incoming request after going online
    setTimeout(() => navigation.navigate('IncomingRequest'), 1800);
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#1A0A1E' }}>
      <View style={styles.statusBar}>
        <View>
          <Text style={styles.greeting}>Good morning</Text>
          <Text style={styles.driverName}>{driver?.name ?? 'Amina Fashola'} 👋</Text>
        </View>
        <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
          <TouchableOpacity onPress={goOnline} style={[styles.onlineBadge, !online && styles.offlineBadge]}>
            <Text style={[styles.onlineText, !online && styles.offlineText]}>{online ? '● ONLINE' : '○ OFFLINE'}</Text>
          </TouchableOpacity>
          <View style={styles.avatar}><Text style={styles.avatarText}>{driver?.initials ?? 'AF'}</Text></View>
        </View>
      </View>

      <View style={styles.earningsBox}>
        <Text style={{ fontSize: 20 }}>💰</Text>
        <View style={{ flex: 1 }}>
          <Text style={styles.earningsLabel}>Today's earnings</Text>
          <Text style={styles.earningsValue}>₦{DRIVER_EARNINGS.today.toLocaleString()}</Text>
        </View>
        <Text style={styles.tripsCount}>{DRIVER_EARNINGS.todayTrips} trips</Text>
      </View>

      <View style={styles.mapArea}>
        <View style={styles.roadH1} />
        <View style={styles.roadH2} />
        <View style={styles.roadV1} />
        <View style={styles.roadV2} />
        <View style={styles.carPin}><Text style={{ fontSize: 13 }}>🚗</Text></View>

        <View style={styles.waitingBubble}>
          <View style={[styles.liveDot, { backgroundColor: online ? colors.success : colors.textLight }]} />
          <Text style={styles.waitingText}>
            {online ? 'Waiting for a ride request…' : 'You are offline — tap to go online'}
          </Text>
        </View>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statBox}><Text style={styles.statVal}>12</Text><Text style={styles.statLabel}>Trips Today</Text></View>
        <View style={styles.statBox}><Text style={styles.statVal}>97%</Text><Text style={styles.statLabel}>Acceptance</Text></View>
        <View style={styles.statBox}><Text style={[styles.statVal, { color: colors.pink }]}>4.97</Text><Text style={styles.statLabel}>Rating</Text></View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  statusBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 54, paddingHorizontal: 16, paddingBottom: 12 },
  greeting: { fontSize: 11, color: 'rgba(255,255,255,0.5)', fontFamily: font.semibold },
  driverName: { fontSize: 17, fontFamily: font.extrabold, color: '#fff', letterSpacing: -0.3 },
  onlineBadge: { backgroundColor: 'rgba(16,185,129,0.2)', borderWidth: 1, borderColor: 'rgba(16,185,129,0.4)', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 5 },
  offlineBadge: { backgroundColor: 'rgba(255,255,255,0.08)', borderColor: 'rgba(255,255,255,0.15)' },
  onlineText: { fontSize: 11, fontFamily: font.bold, color: colors.success },
  offlineText: { color: 'rgba(255,255,255,0.5)' },
  avatar: { width: 36, height: 36, borderRadius: 18, backgroundColor: colors.purple, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#fff', fontSize: 12, fontFamily: font.extrabold },
  earningsBox: { backgroundColor: 'rgba(255,255,255,0.07)', borderRadius: 13, padding: 12, margin: 16, marginTop: 4, flexDirection: 'row', alignItems: 'center', gap: 10 },
  earningsLabel: { fontSize: 11, color: 'rgba(255,255,255,0.5)' },
  earningsValue: { fontSize: 18, fontFamily: font.extrabold, color: '#fff' },
  tripsCount: { fontSize: 11, color: 'rgba(255,255,255,0.5)', fontFamily: font.medium },
  mapArea: { flex: 1, backgroundColor: '#F5E8EF', position: 'relative', overflow: 'hidden' },
  roadH1: { position: 'absolute', top: '38%', left: 0, right: 0, height: 9, backgroundColor: 'rgba(255,255,255,0.7)' },
  roadH2: { position: 'absolute', top: '65%', left: 0, right: 0, height: 9, backgroundColor: 'rgba(255,255,255,0.7)' },
  roadV1: { position: 'absolute', left: '35%', top: 0, bottom: 0, width: 9, backgroundColor: 'rgba(255,255,255,0.7)' },
  roadV2: { position: 'absolute', left: '65%', top: 0, bottom: 0, width: 9, backgroundColor: 'rgba(255,255,255,0.7)' },
  carPin: {
    position: 'absolute', top: '45%', left: '48%', width: 30, height: 30, borderRadius: 15,
    backgroundColor: colors.purple, borderWidth: 2.5, borderColor: '#fff', alignItems: 'center', justifyContent: 'center',
  },
  waitingBubble: {
    position: 'absolute', bottom: 14, left: 14, right: 14, backgroundColor: '#fff', borderRadius: 16,
    paddingVertical: 11, paddingHorizontal: 14, flexDirection: 'row', alignItems: 'center', gap: 8,
  },
  liveDot: { width: 7, height: 7, borderRadius: 3.5 },
  waitingText: { fontSize: 12, fontFamily: font.semibold, color: colors.text },
  statsRow: { flexDirection: 'row', backgroundColor: '#fff', padding: 14, gap: 10 },
  statBox: { flex: 1, alignItems: 'center' },
  statVal: { fontSize: 18, fontFamily: font.extrabold, color: colors.text },
  statLabel: { fontSize: 10, color: colors.textMuted, marginTop: 2, fontFamily: font.medium },
});
