import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { EMERGENCY_CONTACTS } from '../../utils/dummyData';
import { colors, font } from '../../utils/theme';

export default function EmergencyContactsScreen() {
  const navigation = useNavigation<any>();

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backArrow}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.topTitle}>Emergency Contacts</Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <View style={styles.notice}>
          <Text style={styles.noticeText}>
            Notified when you activate SOS or share your live trip link.
          </Text>
        </View>

        {EMERGENCY_CONTACTS.map((c) => (
          <View key={c.id} style={styles.card}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <View style={[styles.avatar, c.isPrimary && { backgroundColor: '#10B981' }]}>
                <Text style={styles.avatarText}>{c.name[0]}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{c.name}</Text>
                <Text style={styles.detail}>{c.phone} · {c.relation}</Text>
              </View>
              <Text style={{ fontSize: 18 }}>✏️</Text>
            </View>
            <View style={styles.tagRow}>
              <View style={[styles.tag, c.isPrimary ? styles.tagGreen : styles.tagPurple]}>
                <Text style={[styles.tagText, c.isPrimary ? { color: colors.success } : { color: colors.purple }]}>
                  {c.isPrimary ? 'Primary' : 'Secondary'}
                </Text>
              </View>
            </View>
          </View>
        ))}

        <TouchableOpacity style={styles.addBtn} activeOpacity={0.8}>
          <Text style={styles.addText}>+ Add Contact</Text>
        </TouchableOpacity>
        <Text style={styles.maxText}>Up to 3 emergency contacts</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  topBar: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: '#fff', paddingTop: 54, paddingBottom: 14, paddingHorizontal: 16, borderBottomWidth: 1, borderBottomColor: 'rgba(0,0,0,0.05)' },
  backBtn: { width: 34, height: 34, borderRadius: 17, backgroundColor: colors.bgInput, alignItems: 'center', justifyContent: 'center' },
  backArrow: { fontSize: 20, fontFamily: font.bold, color: colors.text, marginTop: -2 },
  topTitle: { fontSize: 16, fontFamily: font.extrabold, color: colors.text },
  notice: { backgroundColor: 'rgba(192,84,122,0.06)', borderWidth: 1, borderColor: 'rgba(192,84,122,0.1)', borderRadius: 14, padding: 13, marginBottom: 14 },
  noticeText: { fontSize: 12, color: colors.textMuted, lineHeight: 18, fontFamily: font.medium },
  card: { backgroundColor: '#fff', borderRadius: 16, padding: 14, marginBottom: 10 },
  avatar: { width: 36, height: 36, borderRadius: 18, backgroundColor: colors.purple, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#fff', fontSize: 13, fontFamily: font.extrabold },
  name: { fontSize: 14, fontFamily: font.bold, color: colors.text },
  detail: { fontSize: 11, color: colors.textMuted, marginTop: 1, fontFamily: font.medium },
  tagRow: { flexDirection: 'row', gap: 8, marginTop: 10, paddingTop: 10, borderTopWidth: 1, borderTopColor: 'rgba(0,0,0,0.05)' },
  tag: { borderRadius: 20, paddingHorizontal: 9, paddingVertical: 3 },
  tagGreen: { backgroundColor: 'rgba(16,185,129,0.1)' },
  tagPurple: { backgroundColor: 'rgba(124,63,160,0.1)' },
  tagText: { fontSize: 10, fontFamily: font.bold },
  addBtn: { borderWidth: 1.5, borderColor: colors.pink, borderRadius: 16, paddingVertical: 13, alignItems: 'center', backgroundColor: 'rgba(192,84,122,0.05)', marginTop: 6 },
  addText: { color: colors.pink, fontFamily: font.bold, fontSize: 13 },
  maxText: { textAlign: 'center', fontSize: 11, color: colors.textLight, marginTop: 10, fontFamily: font.medium },
});
