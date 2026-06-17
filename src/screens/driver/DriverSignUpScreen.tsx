import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { colors, gradients, font } from '../../utils/theme';

export default function DriverSignUpScreen() {
  const navigation = useNavigation<any>();
  const [name, setName]     = useState('Amina Fashola');
  const [phone, setPhone]   = useState('+234 802 987 6543');
  const [email, setEmail]   = useState('amina@email.com');
  const [vehicle, setVehicle] = useState('Toyota Camry 2019');
  const [plate, setPlate]   = useState('ABC 234 LA');

  const Field = ({ icon, value, onChangeText, placeholder }: any) => (
    <View style={styles.inputWrap}>
      <Text style={styles.inputIcon}>{icon}</Text>
      <TextInput value={value} onChangeText={onChangeText} placeholder={placeholder} placeholderTextColor={colors.textHint} style={styles.input} />
    </View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <LinearGradient colors={gradients.driver} start={{x:0,y:0}} end={{x:1,y:1}} style={styles.hero}>
        <View style={styles.blob} />
        <Text style={styles.heroTitle}>Become a Driver</Text>
        <Text style={styles.heroSubtitle}>Join 500+ female drivers in Lagos</Text>
      </LinearGradient>

      <ScrollView style={styles.surface} contentContainerStyle={{ padding: 18, paddingTop: 24 }}>
        <Text style={styles.sectionLabel}>PERSONAL INFO</Text>
        <Field icon="👤" value={name}  onChangeText={setName}  placeholder="Full Name" />
        <Field icon="📱" value={phone} onChangeText={setPhone} placeholder="Phone" />
        <Field icon="📧" value={email} onChangeText={setEmail} placeholder="Email" />

        <Text style={styles.sectionLabel}>VEHICLE INFO</Text>
        <Field icon="🚗" value={vehicle} onChangeText={setVehicle} placeholder="Vehicle Make & Model" />
        <Field icon="🔢" value={plate}   onChangeText={setPlate}   placeholder="Plate Number" />

        <Text style={styles.sectionLabel}>DOCUMENTS</Text>
        <View style={styles.docRow}>
          <View style={styles.docBox}>
            <Text style={{ fontSize: 24 }}>🪪</Text>
            <Text style={styles.docLabel}>Driver's Licence</Text>
            <Text style={styles.docTap}>Tap to upload</Text>
          </View>
          <View style={styles.docBox}>
            <Text style={{ fontSize: 24 }}>📄</Text>
            <Text style={styles.docLabel}>Vehicle Papers</Text>
            <Text style={styles.docTap}>Tap to upload</Text>
          </View>
        </View>

        <TouchableOpacity onPress={() => navigation.navigate('DriverLogin')} activeOpacity={0.85} style={{ marginTop: 8 }}>
          <LinearGradient colors={['#7C3FA0', '#5A2C75']} start={{x:0,y:0}} end={{x:1,y:0}} style={styles.submitBtn}>
            <Text style={styles.submitText}>Submit for Verification</Text>
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: { paddingTop: 64, paddingBottom: 44, paddingHorizontal: 20, position: 'relative', overflow: 'hidden' },
  blob: { position: 'absolute', top: -40, right: -40, width: 160, height: 160, borderRadius: 80, backgroundColor: 'rgba(255,255,255,0.06)' },
  heroTitle: { fontSize: 24, fontFamily: font.extrabold, color: '#fff', letterSpacing: -0.5 },
  heroSubtitle: { fontSize: 13, fontFamily: font.medium, color: 'rgba(255,255,255,0.7)', marginTop: 5 },
  surface: { flex: 1, backgroundColor: colors.bg, marginTop: -20, borderTopLeftRadius: 28, borderTopRightRadius: 28 },
  sectionLabel: { fontSize: 10, fontFamily: font.bold, color: colors.textMuted, letterSpacing: 1, marginBottom: 8, marginTop: 6 },
  inputWrap: { backgroundColor: colors.bgInput, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, flexDirection: 'row', alignItems: 'center', gap: 9, marginBottom: 10 },
  inputIcon: { fontSize: 15 },
  input: { flex: 1, fontSize: 13, fontFamily: font.medium, color: colors.text },
  docRow: { flexDirection: 'row', gap: 10, marginBottom: 18 },
  docBox: { flex: 1, borderWidth: 2, borderColor: 'rgba(192,84,122,0.25)', borderStyle: 'dashed', borderRadius: 16, padding: 16, alignItems: 'center', backgroundColor: 'rgba(192,84,122,0.03)' },
  docLabel: { fontSize: 11, fontFamily: font.semibold, color: colors.textMuted, marginTop: 5, textAlign: 'center' },
  docTap: { fontSize: 10, color: colors.textLight, marginTop: 2 },
  submitBtn: { borderRadius: 16, paddingVertical: 15, alignItems: 'center', shadowColor: colors.purple, shadowOpacity: 0.35, shadowRadius: 20, shadowOffset: { width: 0, height: 6 } },
  submitText: { color: '#fff', fontSize: 14, fontFamily: font.bold },
});
