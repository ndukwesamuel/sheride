import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { gradients, font } from '../../utils/theme';

export default function SplashScreen() {
  const navigation = useNavigation<any>();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('Onboarding');
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <LinearGradient
      colors={gradients.primary}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <View style={styles.blob1} />
      <View style={styles.blob2} />

      <View style={styles.logoCircle}>
        <Text style={styles.logoEmoji}>🌸</Text>
      </View>

      <Text style={styles.title}>SheDrive</Text>
      <Text style={styles.subtitle}>Your ride. Your safety.{'\n'}Your people.</Text>

      <View style={styles.dots}>
        <View style={styles.dotActive} />
        <View style={styles.dot} />
        <View style={styles.dot} />
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex:           1,
    alignItems:     'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
  },
  blob1: {
    position:     'absolute',
    top:          -60,
    right:        -60,
    width:        200,
    height:       200,
    borderRadius: 100,
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  blob2: {
    position:     'absolute',
    bottom:       -80,
    left:         -40,
    width:        220,
    height:       220,
    borderRadius: 110,
    backgroundColor: 'rgba(255,255,255,0.04)',
  },
  logoCircle: {
    width:           88,
    height:          88,
    borderRadius:    28,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems:      'center',
    justifyContent:  'center',
    marginBottom:    22,
    borderWidth:     1,
    borderColor:     'rgba(255,255,255,0.2)',
  },
  logoEmoji: { fontSize: 42 },
  title: {
    fontSize:      34,
    fontFamily:    font.extrabold,
    color:         '#fff',
    letterSpacing: -1,
    marginBottom:  10,
  },
  subtitle: {
    fontSize:   13,
    fontFamily: font.medium,
    color:      'rgba(255,255,255,0.72)',
    textAlign:  'center',
    lineHeight: 22,
    marginBottom: 28,
  },
  dots: {
    flexDirection: 'row',
    gap:           6,
  },
  dotActive: {
    width: 26, height: 4, borderRadius: 2,
    backgroundColor: '#fff',
  },
  dot: {
    width: 8, height: 4, borderRadius: 2,
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
});
