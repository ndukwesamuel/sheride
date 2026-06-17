import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { colors, gradients, font, radius } from '../../utils/theme';

export default function SignUpScreen() {
  const navigation = useNavigation<any>();
  const [name, setName]   = useState('Chidinma Okonkwo');
  const [phone, setPhone] = useState('+234 801 234 5678');
  const [email, setEmail] = useState('chidinma@email.com');
  const [password, setPassword] = useState('');
  const [focused, setFocused] = useState<string | null>(null);

  const Field = ({ id, icon, value, onChangeText, placeholder, secure }: any) => (
    <View style={[styles.inputWrap, focused === id && styles.inputFocused]}>
      <Text style={styles.inputIcon}>{icon}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textHint}
        secureTextEntry={secure}
        style={styles.input}
        autoCapitalize={secure ? 'none' : 'words'}
        onFocus={() => setFocused(id)}
        onBlur={() => setFocused(null)}
      />
    </View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <LinearGradient colors={gradients.primary} start={{x:0,y:0}} end={{x:1,y:1}} style={styles.hero}>
        <View style={styles.blob} />
        <Text style={styles.heroTitle}>Create account</Text>
        <Text style={styles.heroSubtitle}>Join the safest ride community</Text>
      </LinearGradient>

      <ScrollView style={styles.surface} contentContainerStyle={{ padding: 18, paddingTop: 26 }}>
        <Field id="name"  icon="👤" value={name}     onChangeText={setName}     placeholder="Full Name" />
        <Field id="phone" icon="📱" value={phone}    onChangeText={setPhone}    placeholder="Phone Number" />
        <Field id="email" icon="📧" value={email}    onChangeText={setEmail}    placeholder="Email Address" />
        <Field id="pw"    icon="🔒" value={password} onChangeText={setPassword} placeholder="Password" secure />

        <TouchableOpacity onPress={() => navigation.navigate('OTP', { phone })} activeOpacity={0.85} style={{ marginTop: 8 }}>
          <LinearGradient colors={gradients.primaryBtn} start={{x:0,y:0}} end={{x:1,y:0}} style={styles.btnPrimary}>
            <Text style={styles.btnPrimaryText}>Create Account</Text>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity style={styles.btnGhost} activeOpacity={0.8}>
          <Text style={styles.btnGhostText}>G   Continue with Google</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('Login')} style={{ marginTop: 16, alignItems: 'center' }}>
          <Text style={styles.bottomText}>
            Already have an account? <Text style={styles.bottomLink}>Log In</Text>
          </Text>
        </TouchableOpacity>

        <Text style={styles.terms}>
          By signing up you agree to our{'\n'}
          <Text style={styles.bottomLink}>Terms of Service</Text> & <Text style={styles.bottomLink}>Privacy Policy</Text>
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: { paddingTop: 64, paddingBottom: 44, paddingHorizontal: 22, position: 'relative', overflow: 'hidden' },
  blob: { position: 'absolute', top: -50, right: -50, width: 180, height: 180, borderRadius: 90, backgroundColor: 'rgba(255,255,255,0.06)' },
  heroTitle: { fontSize: 26, fontFamily: font.extrabold, color: '#fff', letterSpacing: -0.5 },
  heroSubtitle: { fontSize: 13, fontFamily: font.medium, color: 'rgba(255,255,255,0.7)', marginTop: 6 },
  surface: { flex: 1, backgroundColor: colors.bg, marginTop: -20, borderTopLeftRadius: 28, borderTopRightRadius: 28 },
  inputWrap: {
    backgroundColor: colors.bgInput, borderRadius: radius.md, paddingHorizontal: 14, paddingVertical: 12,
    flexDirection: 'row', alignItems: 'center', gap: 9, borderWidth: 1.5, borderColor: 'transparent', marginBottom: 10,
  },
  inputFocused: { borderColor: colors.pink, backgroundColor: colors.bgInputFocus },
  inputIcon: { fontSize: 15 },
  input: { flex: 1, fontSize: 13, fontFamily: font.medium, color: colors.text },
  btnPrimary: {
    borderRadius: radius.lg, paddingVertical: 15, alignItems: 'center',
    shadowColor: colors.pink, shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.4, shadowRadius: 20, elevation: 8,
  },
  btnPrimaryText: { color: '#fff', fontSize: 14, fontFamily: font.bold },
  btnGhost: {
    borderWidth: 1.5, borderColor: colors.pink, borderRadius: radius.lg, paddingVertical: 13,
    alignItems: 'center', backgroundColor: 'rgba(192,84,122,0.05)', marginTop: 10,
  },
  btnGhostText: { color: colors.pink, fontFamily: font.bold, fontSize: 13 },
  bottomText: { fontSize: 12, color: colors.textMuted, fontFamily: font.medium },
  bottomLink: { color: colors.pink, fontFamily: font.bold },
  terms: { fontSize: 10, color: colors.textLight, textAlign: 'center', marginTop: 12, lineHeight: 16, fontFamily: font.medium },
});
