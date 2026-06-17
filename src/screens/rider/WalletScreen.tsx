import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { useWalletStore } from '../../store/walletStore';
import { colors, gradients, font } from '../../utils/theme';

export default function WalletScreen() {
  const navigation = useNavigation<any>();
  const balance = useWalletStore((s) => s.balance);
  const transactions = useWalletStore((s) => s.transactions);

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <LinearGradient colors={gradients.primary} start={{x:0,y:0}} end={{x:1,y:1}} style={styles.hero}>
        <View style={styles.blob} />
        <Text style={styles.balanceLabel}>SheDrive Wallet</Text>
        <Text style={styles.balanceValue}>₦{balance.toLocaleString()}</Text>
      </LinearGradient>

      <View style={styles.surface}>
        <View style={styles.actionsRow}>
          <TouchableOpacity onPress={() => navigation.navigate('AddMoney')} style={styles.addBtn} activeOpacity={0.85}>
            <Text style={styles.addBtnText}>+ Add Money</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.withdrawBtn} activeOpacity={0.8}>
            <Text style={styles.withdrawBtnText}>Withdraw</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionLabel}>RECENT TRANSACTIONS</Text>

        <FlatList
          data={transactions}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          renderItem={({ item }) => (
            <View style={styles.txRow}>
              <View style={[styles.txIcon, { backgroundColor: item.type === 'credit' ? 'rgba(16,185,129,0.08)' : 'rgba(239,68,68,0.08)' }]}>
                <Text style={{ fontSize: 16 }}>{item.icon}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.txLabel}>{item.label}</Text>
                <Text style={styles.txDate}>{item.date}</Text>
              </View>
              <Text style={[styles.txAmount, { color: item.type === 'credit' ? colors.success : colors.error }]}>
                {item.type === 'credit' ? '+' : '-'} ₦{item.amount.toLocaleString()}
              </Text>
            </View>
          )}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: { paddingTop: 54, paddingBottom: 38, paddingHorizontal: 18, position: 'relative', overflow: 'hidden' },
  blob: { position: 'absolute', top: -50, right: -50, width: 180, height: 180, borderRadius: 90, backgroundColor: 'rgba(255,255,255,0.06)' },
  balanceLabel: { fontSize: 12, color: 'rgba(255,255,255,0.7)', fontFamily: font.semibold, marginBottom: 4 },
  balanceValue: { fontSize: 36, fontFamily: font.extrabold, color: '#fff', letterSpacing: -1 },
  surface: { flex: 1, backgroundColor: colors.bg, marginTop: -20, borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: 18 },
  actionsRow: { flexDirection: 'row', gap: 10, marginBottom: 20 },
  addBtn: { flex: 1, backgroundColor: colors.pink, borderRadius: 14, paddingVertical: 13, alignItems: 'center' },
  addBtnText: { color: '#fff', fontSize: 13, fontFamily: font.bold },
  withdrawBtn: { flex: 1, borderWidth: 1.5, borderColor: colors.pink, borderRadius: 14, paddingVertical: 13, alignItems: 'center', backgroundColor: 'rgba(192,84,122,0.05)' },
  withdrawBtnText: { color: colors.pink, fontSize: 13, fontFamily: font.bold },
  sectionLabel: { fontSize: 12, fontFamily: font.bold, color: colors.textMuted, letterSpacing: 0.5, marginBottom: 10 },
  txRow: { flexDirection: 'row', alignItems: 'center', gap: 11, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: 'rgba(0,0,0,0.05)' },
  txIcon: { width: 38, height: 38, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  txLabel: { fontSize: 13, fontFamily: font.semibold, color: colors.text },
  txDate: { fontSize: 11, color: colors.textMuted, marginTop: 1, fontFamily: font.medium },
  txAmount: { fontSize: 13, fontFamily: font.extrabold },
});
