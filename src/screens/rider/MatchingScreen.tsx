import React, { useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useRideStore } from '../../store/rideStore';
import { colors, font } from '../../utils/theme';

export default function MatchingScreen() {
  const navigation = useNavigation<any>();
  const confirmDriver = useRideStore((s) => s.confirmDriver);

  useEffect(() => {
    const timer = setTimeout(() => {
      confirmDriver();
      navigation.replace('DriverConfirmed');
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.ringOuter}>
        <View style={styles.ringInner}>
          <View style={styles.coreCircle}>
            <Text style={{ fontSize: 28 }}>🚗</Text>
          </View>
        </View>
      </View>

      <Text style={styles.title}>Finding your driver…</Text>
      <Text style={styles.subtitle}>Only verified female drivers{'\n'}will be matched to you.</Text>

      <View style={styles.dots}>
        <View style={styles.dotActive} />
        <View style={styles.dot} />
        <View style={styles.dot} />
      </View>

      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.cancelBtn}>
        <Text style={styles.cancelText}>Cancel</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg, alignItems: 'center', justifyContent: 'center', padding: 30 },
  ringOuter: {
    width: 124, height: 124, borderRadius: 62, borderWidth: 2, borderColor: 'rgba(192,84,122,0.14)',
    alignItems: 'center', justifyContent: 'center', marginBottom: 22,
  },
  ringInner: {
    width: 94, height: 94, borderRadius: 47, borderWidth: 2, borderColor: 'rgba(192,84,122,0.28)',
    alignItems: 'center', justifyContent: 'center',
  },
  coreCircle: {
    width: 66, height: 66, borderRadius: 33, backgroundColor: colors.pink,
    alignItems: 'center', justifyContent: 'center',
    shadowColor: colors.pink, shadowOpacity: 0.4, shadowRadius: 24, shadowOffset: { width: 0, height: 8 },
  },
  title: { fontSize: 20, fontFamily: font.extrabold, color: colors.text, letterSpacing: -0.4 },
  subtitle: { fontSize: 13, color: colors.textMuted, textAlign: 'center', marginTop: 8, lineHeight: 21, fontFamily: font.medium },
  dots: { flexDirection: 'row', gap: 6, marginTop: 28 },
  dotActive: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.pink },
  dot: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#E0D4E8' },
  cancelBtn: {
    marginTop: 32, borderWidth: 1.5, borderColor: colors.pink, borderRadius: 14,
    paddingVertical: 12, paddingHorizontal: 40, backgroundColor: 'rgba(192,84,122,0.05)',
  },
  cancelText: { color: colors.pink, fontFamily: font.bold, fontSize: 13 },
});
