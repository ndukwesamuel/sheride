import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { useAuthStore } from '../../store/authStore';
import { colors, gradients, font } from '../../utils/theme';

export default function DriverLoginScreen() {
  const navigation = useNavigation<any>();
  const loginAsDriver = useAuthStore((s) => s.loginAsDriver);
  const [email, setEmail] = useState('amina@email.com');
  const [password, setPassword] = useState('');

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <LinearGradient colors={gradients.driver} start={{x:0,y:0}} end={{x:1,y:1}} style={styles.hero}>
        <View style={styles.blob} />
        <Text style={styles.heroTitle}>Driver Login 🚗</Text>
        <Text style={styles.heroSubtitle}>Welcome back, driver</Text>
      </LinearGradient>

      <ScrollView style={styles.surface} contentContainerStyle={{ padding: 18, paddingTop: 26 }}>
        <View style={styles.inputWrap}>
          <Text style={styles.inputIcon}>📱</Text>
          <TextInput value={email} onChangeText={setEmail} style={styles.input} autoCapitalize="none" />
        </View>
        <View style={styles.inputWrap}>
          <Text style={styles.inputIcon}>🔒</Text>
          <TextInput value={password} onChangeText={setPassword} placeholder="Password" placeholderTextColor={colors.textHint} secureTextEntry style={styles.input} />
        </View>

        <Text style={styles.forgot}>Forgot Password?</Text>

        <TouchableOpacity onPress={loginAsDriver} activeOpacity={0.85}>
          <LinearGradient colors={['#7C3FA0', '#5A2C75']} start={{x:0,y:0}} end={{x:1,y:0}} style={styles.btnPrimary}>
            <Text style={styles.btnPrimaryText}>Log In</Text>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('DriverSignUp')} style={{ marginTop: 16, alignItems: 'center' }}>
          <Text style={styles.bottomText}>
            Not a driver yet? <Text style={styles.bottomLink}>Apply Now</Text>
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: { paddingTop: 70, paddingBottom: 32, paddingHorizontal: 24, position: 'relative', overflow: 'hidden' },
  blob: { position: 'absolute', top: -50, right: -50, width: 180, height: 180, borderRadius: 90, backgroundColor: 'rgba(255,255,255,0.06)' },
  heroTitle: { fontSize: 28, fontFamily: font.extrabold, color: '#fff', letterSpacing: -0.5 },
  heroSubtitle: { fontSize: 13, fontFamily: font.medium, color: 'rgba(255,255,255,0.7)', marginTop: 5 },
  surface: { flex: 1, backgroundColor: colors.bg, marginTop: -20, borderTopLeftRadius: 28, borderTopRightRadius: 28 },
  inputWrap: { backgroundColor: colors.bgInput, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, flexDirection: 'row', alignItems: 'center', gap: 9, marginBottom: 10 },
  inputIcon: { fontSize: 15 },
  input: { flex: 1, fontSize: 13, fontFamily: font.medium, color: colors.text },
  forgot: { textAlign: 'right', color: colors.purple, fontFamily: font.bold, fontSize: 12, marginBottom: 16 },
  btnPrimary: { borderRadius: 16, paddingVertical: 15, alignItems: 'center', shadowColor: colors.purple, shadowOpacity: 0.35, shadowRadius: 20, shadowOffset: { width: 0, height: 6 } },
  btnPrimaryText: { color: '#fff', fontSize: 14, fontFamily: font.bold },
  bottomText: { fontSize: 12, color: colors.textMuted, fontFamily: font.medium },
  bottomLink: { color: colors.pink, fontFamily: font.bold },
});
