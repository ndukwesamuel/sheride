import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAuthStore } from '../../store/authStore';
import { colors, font } from '../../utils/theme';

export default function VehicleDocsScreen() {
  const navigation = useNavigation<any>();
  const driver = useAuthStore((s) => s.driver);
  const vehicle = driver?.vehicle;
  const documents = driver?.documents ?? [];

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backArrow}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.topTitle}>Vehicle & Docs</Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <View style={styles.card}>
          <Text style={styles.sectionLabel}>VEHICLE</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 13 }}>
            <Text style={{ fontSize: 36 }}>🚗</Text>
            <View>
              <Text style={styles.vehicleName}>{vehicle?.make} {vehicle?.model} {vehicle?.year}</Text>
              <Text style={styles.vehicleSub}>{vehicle?.color} · 4-door sedan</Text>
              <Text style={styles.plate}>{vehicle?.plate}</Text>
            </View>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionLabel}>DOCUMENTS</Text>
          {documents.map((doc, i) => (
            <View key={doc.id} style={[styles.docRow, i === documents.length - 1 && { borderBottomWidth: 0 }]}>
              <View style={styles.docIcon}><Text style={{ fontSize: 16 }}>📄</Text></View>
              <View style={{ flex: 1 }}>
                <Text style={styles.docName}>{doc.name}</Text>
                <Text style={styles.docExpiry}>Expires: {doc.expiry}</Text>
              </View>
              <View style={styles.verifiedTag}><Text style={styles.verifiedText}>✓ Verified</Text></View>
            </View>
          ))}
        </View>

        <View style={styles.allGoodBox}>
          <Text style={{ fontSize: 22 }}>🌟</Text>
          <Text style={styles.allGoodTitle}>All Documents Verified</Text>
          <Text style={styles.allGoodSub}>Your profile is fully approved.{'\n'}You can accept rides anytime.</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  topBar: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: '#fff', paddingTop: 54, paddingBottom: 14, paddingHorizontal: 16, borderBottomWidth: 1, borderBottomColor: 'rgba(0,0,0,0.05)' },
  backBtn: { width: 34, height: 34, borderRadius: 17, backgroundColor: colors.bgInput, alignItems: 'center', justifyContent: 'center' },
  backArrow: { fontSize: 20, fontFamily: font.bold, color: colors.text, marginTop: -2 },
  topTitle: { fontSize: 16, fontFamily: font.extrabold, color: colors.text },
  card: { backgroundColor: '#fff', borderRadius: 18, padding: 16, marginBottom: 12 },
  sectionLabel: { fontSize: 11, fontFamily: font.bold, color: colors.textMuted, letterSpacing: 0.5, marginBottom: 12 },
  vehicleName: { fontSize: 16, fontFamily: font.extrabold, color: colors.text, letterSpacing: -0.3 },
  vehicleSub: { fontSize: 12, color: colors.textMuted, marginTop: 2, fontFamily: font.medium },
  plate: { fontSize: 13, fontFamily: font.bold, color: colors.pink, marginTop: 3 },
  docRow: { flexDirection: 'row', alignItems: 'center', gap: 11, paddingVertical: 11, borderBottomWidth: 1, borderBottomColor: 'rgba(0,0,0,0.05)' },
  docIcon: { width: 36, height: 36, borderRadius: 11, backgroundColor: 'rgba(16,185,129,0.1)', alignItems: 'center', justifyContent: 'center' },
  docName: { fontSize: 13, fontFamily: font.semibold, color: colors.text },
  docExpiry: { fontSize: 11, color: colors.textMuted, marginTop: 1, fontFamily: font.medium },
  verifiedTag: { backgroundColor: 'rgba(16,185,129,0.1)', borderRadius: 8, paddingHorizontal: 8, paddingVertical: 3 },
  verifiedText: { fontSize: 9, color: colors.success, fontFamily: font.bold },
  allGoodBox: { backgroundColor: 'rgba(16,185,129,0.08)', borderWidth: 1.5, borderColor: 'rgba(16,185,129,0.2)', borderRadius: 16, padding: 18, alignItems: 'center', gap: 6 },
  allGoodTitle: { fontSize: 14, fontFamily: font.bold, color: colors.success },
  allGoodSub: { fontSize: 11, color: colors.textMuted, textAlign: 'center', lineHeight: 17, fontFamily: font.medium },
});
