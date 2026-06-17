import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { RIDE_HISTORY } from '../../utils/dummyData';
import { colors, font } from '../../utils/theme';

const TABS = ['All', 'This Week', 'This Month'];

export default function RideHistoryScreen() {
  const [tab, setTab] = useState('All');

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <View style={styles.topBar}>
        <Text style={styles.topTitle}>My Rides</Text>
      </View>

      <View style={styles.tabRow}>
        {TABS.map((t) => (
          <TouchableOpacity key={t} onPress={() => setTab(t)} style={styles.tabItem}>
            <Text style={[styles.tabText, tab === t && styles.tabTextActive]}>{t}</Text>
            {tab === t && <View style={styles.tabUnderline} />}
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={RIDE_HISTORY}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 14 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardTop}>
              <View style={styles.row}>
                <View style={styles.avatar}><Text style={styles.avatarText}>{item.initials}</Text></View>
                <View>
                  <Text style={styles.driverName}>{item.driverName}</Text>
                  <Text style={styles.time}>{item.date}, {item.time}</Text>
                </View>
              </View>
              <Text style={[styles.fare, item.status === 'cancelled' && { color: colors.error }]}>
                {item.status === 'cancelled' ? 'Cancelled' : `₦${item.fare.toLocaleString()}`}
              </Text>
            </View>
            <View style={styles.routeRow}>
              <Text style={styles.routeText}>{item.from} → {item.to}</Text>
              <View style={styles.badge}><Text style={styles.badgeText}>{item.rideType}</Text></View>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  topBar: { backgroundColor: '#fff', paddingTop: 54, paddingBottom: 14, paddingHorizontal: 18, borderBottomWidth: 1, borderBottomColor: 'rgba(0,0,0,0.05)' },
  topTitle: { fontSize: 18, fontFamily: font.extrabold, color: colors.text },
  tabRow: { flexDirection: 'row', backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: 'rgba(0,0,0,0.05)' },
  tabItem: { flex: 1, alignItems: 'center', paddingVertical: 12 },
  tabText: { fontSize: 12, color: colors.textMuted, fontFamily: font.semibold },
  tabTextActive: { color: colors.pink, fontFamily: font.bold },
  tabUnderline: { height: 2.5, backgroundColor: colors.pink, width: '60%', marginTop: 6, borderRadius: 2 },
  card: { backgroundColor: '#fff', borderRadius: 16, padding: 14, marginBottom: 10 },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  avatar: { width: 36, height: 36, borderRadius: 18, backgroundColor: colors.pink, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#fff', fontSize: 12, fontFamily: font.extrabold },
  driverName: { fontSize: 13, fontFamily: font.bold, color: colors.text },
  time: { fontSize: 11, color: colors.textMuted, fontFamily: font.medium },
  fare: { fontSize: 16, fontFamily: font.extrabold, color: colors.pink },
  routeRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingLeft: 45 },
  routeText: { fontSize: 12, color: colors.textMuted, fontFamily: font.medium },
  badge: { backgroundColor: 'rgba(192,84,122,0.1)', borderRadius: 20, paddingHorizontal: 9, paddingVertical: 3 },
  badgeText: { fontSize: 10, color: colors.pink, fontFamily: font.bold },
});
