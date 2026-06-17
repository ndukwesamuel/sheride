import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { useAuthStore } from '../../store/authStore';
import { colors, gradients, font, radius } from '../../utils/theme';

export default function LoginScreen() {
  const navigation = useNavigation<any>();
  const loginAsRider  = useAuthStore((s) => s.loginAsRider);
  const loginAsDriver = useAuthStore((s) => s.loginAsDriver);

  const [identifier, setIdentifier] = useState('chidinma@email.com');
  const [password, setPassword]     = useState('');
  const [focused, setFocused]       = useState<'id' | 'pw' | null>(null);

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <LinearGradient
        colors={gradients.primary}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.hero}
      >
        <View style={styles.blob} />
        <Text style={styles.heroTitle}>Welcome back 👋</Text>
        <Text style={styles.heroSubtitle}>Log in to your SheDrive account</Text>
      </LinearGradient>

      <ScrollView style={styles.surface} contentContainerStyle={{ padding: 18, paddingTop: 26 }}>
        <View style={[styles.inputWrap, focused === 'id' && styles.inputFocused]}>
          <Text style={styles.inputIcon}>📱</Text>
          <TextInput
            value={identifier}
            onChangeText={setIdentifier}
            placeholder="Phone or Email"
            placeholderTextColor={colors.textHint}
            style={styles.input}
            autoCapitalize="none"
            onFocus={() => setFocused('id')}
            onBlur={() => setFocused(null)}
          />
        </View>

        <View style={[styles.inputWrap, focused === 'pw' && styles.inputFocused]}>
          <Text style={styles.inputIcon}>🔒</Text>
          <TextInput
            value={password}
            onChangeText={setPassword}
            placeholder="Password"
            placeholderTextColor={colors.textHint}
            secureTextEntry
            style={styles.input}
            onFocus={() => setFocused('pw')}
            onBlur={() => setFocused(null)}
          />
        </View>

        <TouchableOpacity style={{ alignSelf: 'flex-end', marginBottom: 16 }}>
          <Text style={styles.forgotText}>Forgot Password?</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={loginAsRider} activeOpacity={0.85}>
          <LinearGradient colors={gradients.primaryBtn} start={{x:0,y:0}} end={{x:1,y:0}} style={styles.btnPrimary}>
            <Text style={styles.btnPrimaryText}>Log In as Rider</Text>
          </LinearGradient>
        </TouchableOpacity>

        <View style={styles.dividerRow}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>OR</Text>
          <View style={styles.dividerLine} />
        </View>

        <TouchableOpacity onPress={loginAsDriver} style={styles.btnGhost} activeOpacity={0.8}>
          <Text style={styles.btnGhostText}>🚗  Log In as Driver (Demo)</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('SignUp')} style={{ marginTop: 18, alignItems: 'center' }}>
          <Text style={styles.bottomText}>
            New here? <Text style={styles.bottomLink}>Create Account</Text>
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: {
    paddingTop:        64,
    paddingBottom:     44,
    paddingHorizontal: 22,
    position:          'relative',
    overflow:          'hidden',
  },
  blob: {
    position: 'absolute', top: -50, right: -50,
    width: 180, height: 180, borderRadius: 90,
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  heroTitle: {
    fontSize: 28, fontFamily: font.extrabold, color: '#fff', letterSpacing: -0.5,
  },
  heroSubtitle: {
    fontSize: 13, fontFamily: font.medium, color: 'rgba(255,255,255,0.7)', marginTop: 6,
  },
  surface: {
    flex: 1,
    backgroundColor: colors.bg,
    marginTop: -20,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
  },
  inputWrap: {
    backgroundColor:   colors.bgInput,
    borderRadius:      radius.md,
    paddingHorizontal: 14,
    paddingVertical:   12,
    flexDirection:     'row',
    alignItems:        'center',
    gap:               9,
    borderWidth:       1.5,
    borderColor:       'transparent',
    marginBottom:      10,
  },
  inputFocused: {
    borderColor:     colors.pink,
    backgroundColor: colors.bgInputFocus,
  },
  inputIcon: { fontSize: 15 },
  input: {
    flex: 1, fontSize: 13, fontFamily: font.medium, color: colors.text,
  },
  forgotText: { color: colors.pink, fontFamily: font.bold, fontSize: 12 },
  btnPrimary: {
    borderRadius: radius.lg, paddingVertical: 15, alignItems: 'center',
    shadowColor: colors.pink, shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4, shadowRadius: 20, elevation: 8,
  },
  btnPrimaryText: { color: '#fff', fontSize: 14, fontFamily: font.bold },
  dividerRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginVertical: 14 },
  dividerLine: { flex: 1, height: 1, backgroundColor: 'rgba(0,0,0,0.08)' },
  dividerText: { fontSize: 11, color: colors.textHint, fontFamily: font.semibold },
  btnGhost: {
    borderWidth: 1.5, borderColor: colors.pink, borderRadius: radius.lg,
    paddingVertical: 13, alignItems: 'center', backgroundColor: 'rgba(192,84,122,0.05)',
  },
  btnGhostText: { color: colors.pink, fontFamily: font.bold, fontSize: 13 },
  bottomText: { fontSize: 12, color: colors.textMuted, fontFamily: font.medium },
  bottomLink: { color: colors.pink, fontFamily: font.bold },
});
