import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { EMERGENCY_CONTACTS } from '../../utils/dummyData';
import { colors, font } from '../../utils/theme';

export default function SOSScreen() {
  const navigation = useNavigation<any>();
  const primaryContact = EMERGENCY_CONTACTS.find((c) => c.isPrimary) ?? EMERGENCY_CONTACTS[0];

  return (
    <View style={{ flex: 1, backgroundColor: '#DC2626' }}>
      <View style={styles.header}>
        <Text style={{ fontSize: 54 }}>🆘</Text>
        <Text style={styles.title}>Emergency SOS</Text>
        <Text style={styles.subtitle}>Your location is being shared.{'\n'}Help is on the way.</Text>
      </View>

      <ScrollView style={styles.surface} contentContainerStyle={{ padding: 20, paddingTop: 24 }}>
        <View style={styles.actionCard}>
          <View style={[styles.iconCircle, { backgroundColor: colors.error }]}><Text style={{ fontSize: 20 }}>👮</Text></View>
          <View style={{ flex: 1 }}>
            <Text style={styles.actionTitle}>Call Police</Text>
            <Text style={styles.actionSub}>Emergency line: 112</Text>
          </View>
        </View>

        <View style={styles.actionCard}>
          <View style={[styles.iconCircle, { backgroundColor: colors.pink }]}><Text style={{ fontSize: 20 }}>📞</Text></View>
          <View style={{ flex: 1 }}>
            <Text style={styles.actionTitle}>Call Emergency Contact</Text>
            <Text style={styles.actionSub}>{primaryContact.name} · {primaryContact.phone}</Text>
          </View>
        </View>

        <View style={styles.actionCard}>
          <View style={[styles.iconCircle, { backgroundColor: colors.purple }]}><Text style={{ fontSize: 20 }}>📡</Text></View>
          <View style={{ flex: 1 }}>
            <Text style={styles.actionTitle}>Share Live Location</Text>
            <Text style={styles.actionSub}>Send to all emergency contacts</Text>
          </View>
        </View>

        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.dismissBtn} activeOpacity={0.8}>
          <Text style={styles.dismissText}>Dismiss — I am safe</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { alignItems: 'center', paddingTop: 50, paddingBottom: 26, paddingHorizontal: 22, gap: 8 },
  title: { fontSize: 22, fontFamily: font.extrabold, color: '#fff', letterSpacing: -0.4 },
  subtitle: { fontSize: 12, color: 'rgba(255,255,255,0.8)', textAlign: 'center', lineHeight: 18, fontFamily: font.medium },
  surface: { flex: 1, backgroundColor: colors.bg, borderTopLeftRadius: 28, borderTopRightRadius: 28 },
  actionCard: {
    backgroundColor: '#fff', borderRadius: 18, padding: 16, flexDirection: 'row', alignItems: 'center', gap: 13,
    marginBottom: 10, borderWidth: 1.5, borderColor: 'rgba(239,68,68,0.15)',
  },
  iconCircle: { width: 46, height: 46, borderRadius: 23, alignItems: 'center', justifyContent: 'center' },
  actionTitle: { fontSize: 15, fontFamily: font.extrabold, color: colors.text },
  actionSub: { fontSize: 12, color: colors.textMuted, marginTop: 1, fontFamily: font.medium },
  dismissBtn: { backgroundColor: colors.bgInput, borderRadius: 16, paddingVertical: 14, alignItems: 'center', marginTop: 16 },
  dismissText: { fontSize: 13, fontFamily: font.bold, color: colors.textMuted },
});
