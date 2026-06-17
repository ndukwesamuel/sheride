import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TextInput, TouchableOpacity, FlatList,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SEARCH_SUGGESTIONS } from '../../utils/dummyData';
import { useRideStore } from '../../store/rideStore';
import { colors, font } from '../../utils/theme';

export default function SearchScreen() {
  const navigation = useNavigation<any>();
  const setDestination = useRideStore((s) => s.setDestination);
  const [query, setQuery] = useState('');

  const selectPlace = (place: typeof SEARCH_SUGGESTIONS[0]) => {
    setDestination({ name: place.name, latitude: place.latitude, longitude: place.longitude });
    navigation.navigate('ChooseRide', { destinationId: place.id });
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <View style={styles.topRow}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backArrow}>‹</Text>
        </TouchableOpacity>
        <View style={styles.inputWrap}>
          <Text style={styles.inputIcon}>🔍</Text>
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search destination…"
            placeholderTextColor={colors.textHint}
            style={styles.input}
            autoFocus
          />
        </View>
      </View>

      <Text style={styles.sectionLabel}>SUGGESTIONS</Text>

      <FlatList
        data={SEARCH_SUGGESTIONS.filter((s) =>
          query ? s.name.toLowerCase().includes(query.toLowerCase()) : true
        )}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingHorizontal: 14 }}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.row} onPress={() => selectPlace(item)} activeOpacity={0.7}>
            <View style={styles.rowIcon}>
              <Text style={{ fontSize: 17 }}>{item.icon}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.rowTitle}>{item.name}</Text>
              <Text style={styles.rowSub}>{item.address}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  topRow: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    paddingHorizontal: 16, paddingTop: 54, paddingBottom: 14,
  },
  backBtn: {
    width: 36, height: 36, borderRadius: 18, backgroundColor: colors.bgInput,
    alignItems: 'center', justifyContent: 'center',
  },
  backArrow: { fontSize: 20, fontFamily: font.bold, color: colors.text, marginTop: -2 },
  inputWrap: {
    flex: 1, backgroundColor: colors.bgInputFocus, borderRadius: 14,
    paddingHorizontal: 14, paddingVertical: 11, flexDirection: 'row', alignItems: 'center', gap: 9,
    borderWidth: 1.5, borderColor: colors.pink,
  },
  inputIcon: { fontSize: 16 },
  input: { flex: 1, fontSize: 13, fontFamily: font.medium, color: colors.text },
  sectionLabel: {
    fontSize: 11, fontFamily: font.bold, color: colors.textLight,
    letterSpacing: 1.2, marginLeft: 18, marginBottom: 8,
  },
  row: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    backgroundColor: '#fff', borderRadius: 14, padding: 13, marginBottom: 8,
  },
  rowIcon: {
    width: 40, height: 40, borderRadius: 13, backgroundColor: 'rgba(192,84,122,0.08)',
    alignItems: 'center', justifyContent: 'center',
  },
  rowTitle: { fontSize: 13, fontFamily: font.semibold, color: colors.text },
  rowSub: { fontSize: 11, color: colors.textMuted, fontFamily: font.medium, marginTop: 1 },
});
