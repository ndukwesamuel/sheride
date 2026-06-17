import React, { useState, useRef } from 'react';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity, Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { ONBOARDING_SLIDES } from '../../utils/dummyData';
import { font } from '../../utils/theme';

const { width } = Dimensions.get('window');

const SLIDE_GRADIENTS: Array<readonly [string, string, string]> = [
  ['#C0547A', '#9B3D8A', '#7C3FA0'],
  ['#7C3FA0', '#9B3D8A', '#C0547A'],
  ['#9B3D8A', '#C0547A', '#E07060'],
];

export default function OnboardingScreen() {
  const navigation = useNavigation<any>();
  const [index, setIndex] = useState(0);
  const listRef = useRef<FlatList>(null);

  const goNext = () => {
    if (index < ONBOARDING_SLIDES.length - 1) {
      listRef.current?.scrollToIndex({ index: index + 1 });
      setIndex(index + 1);
    } else {
      navigation.replace('Login');
    }
  };

  const skip = () => navigation.replace('Login');

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        ref={listRef}
        data={ONBOARDING_SLIDES}
        keyExtractor={(item) => String(item.id)}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        scrollEnabled={false}
        renderItem={({ item, index: i }) => (
          <LinearGradient
            colors={SLIDE_GRADIENTS[i] as any}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[styles.slide, { width }]}
          >
            <View style={styles.emojiWrap}>
              <Text style={styles.emoji}>{item.emoji}</Text>
            </View>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.subtitle}>{item.subtitle}</Text>

            <View style={styles.dots}>
              {ONBOARDING_SLIDES.map((_, di) => (
                <View key={di} style={di === index ? styles.dotActive : styles.dot} />
              ))}
            </View>

            <View style={styles.btnRow}>
              {i < ONBOARDING_SLIDES.length - 1 ? (
                <>
                  <TouchableOpacity onPress={skip} style={styles.skipBtn}>
                    <Text style={styles.skipText}>Skip</Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={goNext} style={styles.nextBtn}>
                    <Text style={styles.nextText}>Next →</Text>
                  </TouchableOpacity>
                </>
              ) : (
                <TouchableOpacity onPress={goNext} style={styles.getStartedBtn}>
                  <Text style={styles.getStartedText}>Get Started 🌸</Text>
                </TouchableOpacity>
              )}
            </View>
          </LinearGradient>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  slide: {
    flex:              1,
    alignItems:        'center',
    justifyContent:    'center',
    paddingHorizontal: 32,
  },
  emojiWrap: {
    marginBottom: 20,
  },
  emoji: { fontSize: 72 },
  title: {
    fontSize:      24,
    fontFamily:    font.extrabold,
    color:         '#fff',
    textAlign:     'center',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize:   13,
    fontFamily: font.medium,
    color:      'rgba(255,255,255,0.78)',
    textAlign:  'center',
    marginTop:  10,
    lineHeight: 21,
  },
  dots: {
    flexDirection: 'row',
    gap:           6,
    marginTop:     32,
  },
  dotActive: { width: 22, height: 4, borderRadius: 2, backgroundColor: '#fff' },
  dot:       { width: 8,  height: 4, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.3)' },
  btnRow: {
    width:        '100%',
    marginTop:    28,
    flexDirection:'row',
    gap:          10,
  },
  skipBtn: {
    flex: 1,
    paddingVertical: 13,
    borderRadius:    14,
    backgroundColor: 'rgba(255,255,255,0.12)',
    alignItems:      'center',
  },
  skipText: { color: 'rgba(255,255,255,0.85)', fontFamily: font.semibold, fontSize: 13 },
  nextBtn: {
    flex: 1,
    paddingVertical: 13,
    borderRadius:    14,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems:      'center',
  },
  nextText: { color: '#fff', fontFamily: font.bold, fontSize: 13 },
  getStartedBtn: {
    width:           '100%',
    paddingVertical: 14,
    borderRadius:    16,
    backgroundColor: '#fff',
    alignItems:      'center',
  },
  getStartedText: { color: '#C0547A', fontFamily: font.bold, fontSize: 14 },
});
