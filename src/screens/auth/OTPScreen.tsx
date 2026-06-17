import React, { useState, useRef } from 'react';
import {
  View, Text, StyleSheet, TextInput, TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useAuthStore } from '../../store/authStore';
import { DEMO_OTP } from '../../utils/dummyData';
import { colors, gradients, font } from '../../utils/theme';

export default function OTPScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const phone = route.params?.phone ?? '+234 801 234 5678';
  const loginAsRider = useAuthStore((s) => s.loginAsRider);

  const [digits, setDigits] = useState<string[]>(DEMO_OTP.split(''));
  const inputs = useRef<Array<TextInput | null>>([]);

  const handleChange = (val: string, idx: number) => {
    const next = [...digits];
    next[idx] = val.slice(-1);
    setDigits(next);
    if (val && idx < 5) inputs.current[idx + 1]?.focus();
  };

  const verify = () => {
    loginAsRider();
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <LinearGradient colors={gradients.primary} start={{x:0,y:0}} end={{x:1,y:1}} style={styles.hero}>
        <View style={styles.blob} />
        <Text style={styles.heroTitle}>Verify Number</Text>
        <Text style={styles.heroSubtitle}>Code sent to {phone}</Text>
      </LinearGradient>

      <View style={styles.surface}>
        <Text style={styles.instruction}>Enter the 6-digit code we sent{'\n'}to your phone number</Text>

        <View style={styles.otpRow}>
          {digits.map((d, i) => (
            <TextInput
              key={i}
              ref={(r) => { inputs.current[i] = r; }}
              value={d}
              onChangeText={(val) => handleChange(val, i)}
              keyboardType="number-pad"
              maxLength={1}
              style={[styles.otpBox, d && styles.otpBoxFilled]}
            />
          ))}
        </View>

        <TouchableOpacity onPress={verify} activeOpacity={0.85} style={{ width: '100%' }}>
          <LinearGradient colors={gradients.primaryBtn} start={{x:0,y:0}} end={{x:1,y:0}} style={styles.btnPrimary}>
            <Text style={styles.btnPrimaryText}>Verify & Continue</Text>
          </LinearGradient>
        </TouchableOpacity>

        <Text style={styles.resendText}>Didn't get a code? <Text style={styles.link}>Resend (30s)</Text></Text>

        <View style={styles.demoNote}>
          <Text style={styles.demoText}>Demo OTP: <Text style={styles.demoCode}>{DEMO_OTP}</Text></Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: { paddingTop: 64, paddingBottom: 44, paddingHorizontal: 22, position: 'relative', overflow: 'hidden' },
  blob: { position: 'absolute', top: -50, right: -50, width: 180, height: 180, borderRadius: 90, backgroundColor: 'rgba(255,255,255,0.06)' },
  heroTitle: { fontSize: 26, fontFamily: font.extrabold, color: '#fff', letterSpacing: -0.5 },
  heroSubtitle: { fontSize: 13, fontFamily: font.medium, color: 'rgba(255,255,255,0.7)', marginTop: 6 },
  surface: {
    flex: 1, backgroundColor: colors.bg, marginTop: -20, borderTopLeftRadius: 28, borderTopRightRadius: 28,
    alignItems: 'center', paddingTop: 28, paddingHorizontal: 22,
  },
  instruction: { fontSize: 13, color: colors.textMuted, textAlign: 'center', lineHeight: 21, marginBottom: 24, fontFamily: font.medium },
  otpRow: { flexDirection: 'row', gap: 8, marginBottom: 28 },
  otpBox: {
    width: 42, height: 50, borderRadius: 13, borderWidth: 2, borderColor: 'rgba(0,0,0,0.08)',
    backgroundColor: colors.bg, textAlign: 'center', fontSize: 19, fontFamily: font.extrabold, color: colors.text,
  },
  otpBoxFilled: { borderColor: colors.pink, backgroundColor: colors.bgInputFocus },
  btnPrimary: {
    borderRadius: 16, paddingVertical: 15, alignItems: 'center', marginBottom: 12,
    shadowColor: colors.pink, shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.4, shadowRadius: 20, elevation: 8,
  },
  btnPrimaryText: { color: '#fff', fontSize: 14, fontFamily: font.bold },
  resendText: { fontSize: 12, color: colors.textMuted, fontFamily: font.medium },
  link: { color: colors.pink, fontFamily: font.bold },
  demoNote: { backgroundColor: 'rgba(192,84,122,0.06)', borderRadius: 12, paddingHorizontal: 18, paddingVertical: 9, marginTop: 16 },
  demoText: { fontSize: 12, color: colors.textMuted, fontFamily: font.medium },
  demoCode: { color: colors.pink, fontFamily: font.bold },
});
