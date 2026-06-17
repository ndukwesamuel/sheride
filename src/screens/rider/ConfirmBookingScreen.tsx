import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useRideStore } from '../../store/rideStore';
import { useWalletStore } from '../../store/walletStore';
import { RIDE_TYPES } from '../../utils/dummyData';
import { colors, font } from '../../utils/theme';

export default function ConfirmBookingScreen() {
  const navigation = useNavigation<any>();
  const destination = useRideStore((s) => s.destination);
  const selectedRideType = useRideStore((s) => s.selectedRideType);
  const startSearch = useRideStore((s) => s.startSearch);
  const balance = useWalletStore((s) => s.balance);

  const ride = RIDE_TYPES.find((r) => r.id === selectedRideType) ?? RIDE_TYPES[0];
  const distanceFare = Math.round(ride.pricePerKm * 12.4 * 0.1);
  const total = ride.baseFare + distanceFare + ride.serviceFee;

  const confirm = () => {
    startSearch();
    navigation.navigate('Matching');
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backArrow}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.topTitle}>Booking Summary</Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <View style={styles.card}>
          <View style={{ flexDirection: 'row', gap: 12 }}>
            <View style={styles.dotsCol}>
              <View style={styles.dotPink} />
              <View style={styles.dotLine} />
              <View style={styles.dotPurple} />
            </View>
            <View style={{ flex: 1, gap: 14 }}>
              <View>
                <Text style={styles.miniLabel}>FROM</Text>
                <Text style={styles.locText}>Victoria Island, Lagos</Text>
              </View>
              <View>
                <Text style={styles.miniLabel}>TO</Text>
                <Text style={styles.locText}>{destination?.name ?? 'Destination'}</Text>
              </View>
            </View>
            <View style={styles.pill}><Text style={styles.pillText}>{ride.name}</Text></View>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardLabel}>Fare Breakdown</Text>
          <Row label="Base fare" value={`₦${ride.baseFare.toLocaleString()}`} />
          <Row label="Distance (12.4 km)" value={`₦${distanceFare.toLocaleString()}`} />
          <Row label="Service fee" value={`₦${ride.serviceFee.toLocaleString()}`} />
          <View style={styles.sep} />
          <View style={styles.rowBetween}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>₦{total.toLocaleString()}</Text>
          </View>
        </View>

        <View style={styles.card}>
          <View style={styles.rowBetween}>
            <View style={{ flexDirection: 'row', gap: 10, alignItems: 'center' }}>
              <Text style={{ fontSize: 22 }}>💳</Text>
              <View>
                <Text style={styles.payLabel}>SheDrive Wallet</Text>
                <Text style={styles.payBalance}>Balance: ₦{balance.toLocaleString()}</Text>
              </View>
            </View>
            <Text style={styles.changeText}>Change</Text>
          </View>
        </View>

        <TouchableOpacity onPress={confirm} activeOpacity={0.85} style={styles.confirmBtn}>
          <Text style={styles.confirmText}>Confirm Ride 🌸</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.scheduleBtn}>
          <Text style={styles.scheduleText}>Schedule for later</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.rowBetween}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={styles.rowValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  topBar: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    backgroundColor: '#fff', paddingTop: 54, paddingBottom: 14, paddingHorizontal: 16,
    borderBottomWidth: 1, borderBottomColor: 'rgba(0,0,0,0.05)',
  },
  backBtn: { width: 34, height: 34, borderRadius: 17, backgroundColor: colors.bgInput, alignItems: 'center', justifyContent: 'center' },
  backArrow: { fontSize: 20, fontFamily: font.bold, color: colors.text, marginTop: -2 },
  topTitle: { fontSize: 16, fontFamily: font.extrabold, color: colors.text },
  card: {
    backgroundColor: '#fff', borderRadius: 18, padding: 16, marginBottom: 10,
    borderWidth: 1, borderColor: 'rgba(0,0,0,0.05)',
  },
  dotsCol: { alignItems: 'center', gap: 3, paddingTop: 3 },
  dotPink: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.pink },
  dotLine: { width: 2, height: 22, backgroundColor: 'rgba(192,84,122,0.3)' },
  dotPurple: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.purple },
  miniLabel: { fontSize: 10, fontFamily: font.bold, color: colors.textLight, letterSpacing: 0.5, marginBottom: 2 },
  locText: { fontSize: 14, fontFamily: font.bold, color: colors.text },
  pill: { backgroundColor: 'rgba(192,84,122,0.1)', borderRadius: 20, paddingHorizontal: 9, paddingVertical: 3, alignSelf: 'flex-start' },
  pillText: { fontSize: 10, fontFamily: font.bold, color: colors.pink },
  cardLabel: { fontSize: 11, fontFamily: font.bold, color: colors.textMuted, letterSpacing: 0.5, marginBottom: 10, textTransform: 'uppercase' },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 6 },
  rowLabel: { fontSize: 13, color: colors.textMuted, fontFamily: font.medium },
  rowValue: { fontSize: 13, fontFamily: font.semibold, color: colors.text },
  sep: { height: 1, backgroundColor: 'rgba(0,0,0,0.06)', marginVertical: 4 },
  totalLabel: { fontSize: 15, fontFamily: font.extrabold, color: colors.text },
  totalValue: { fontSize: 17, fontFamily: font.extrabold, color: colors.pink },
  payLabel: { fontSize: 13, fontFamily: font.bold, color: colors.text },
  payBalance: { fontSize: 11, color: colors.textMuted, marginTop: 1, fontFamily: font.medium },
  changeText: { fontSize: 12, color: colors.pink, fontFamily: font.bold },
  confirmBtn: {
    backgroundColor: colors.pink, borderRadius: 16, paddingVertical: 15, alignItems: 'center', marginTop: 6,
    shadowColor: colors.pink, shadowOpacity: 0.4, shadowRadius: 20, shadowOffset: { width: 0, height: 6 },
  },
  confirmText: { color: '#fff', fontSize: 14, fontFamily: font.bold },
  scheduleBtn: {
    borderWidth: 1.5, borderColor: colors.pink, borderRadius: 16, paddingVertical: 13,
    alignItems: 'center', marginTop: 10, backgroundColor: 'rgba(192,84,122,0.05)',
  },
  scheduleText: { color: colors.pink, fontFamily: font.bold, fontSize: 13 },
});
