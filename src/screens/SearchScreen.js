import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  FlatList, StyleSheet, Dimensions, StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import FoodCard from '../components/FoodCard';
import { MENU, SUGGESTIONS, COLORS } from '../data/menu';

const { width } = Dimensions.get('window');
const CARD = (width - 32) / 2;

export default function SearchScreen() {
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const results = q
    ? MENU.filter(i =>
        i.name.toLowerCase().includes(q) ||
        i.category.toLowerCase().includes(q) ||
        i.desc.toLowerCase().includes(q))
    : MENU;

  const Header = () => (
    <View>
      {/* Search box */}
      <View style={s.barWrap}>
        <Text style={s.searchIcon}>🔍</Text>
        <TextInput
          value={query} onChangeText={setQuery}
          placeholder="Search dishes, categories…"
          placeholderTextColor="#444"
          style={s.input}
          autoCorrect={false}
        />
        {query.length > 0 && (
          <TouchableOpacity onPress={() => setQuery('')} style={s.clearBtn}>
            <Text style={s.clearTxt}>✕</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Suggestions */}
      {!q && (
        <>
          <Text style={s.label}>POPULAR SEARCHES</Text>
          <View style={s.chips}>
            {SUGGESTIONS.map(sg => (
              <TouchableOpacity key={sg} style={s.chip} onPress={() => setQuery(sg)} activeOpacity={0.7}>
                <Text style={s.chipTxt}>↗ {sg}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <Text style={s.label}>ALL ITEMS ({MENU.length})</Text>
        </>
      )}

      {/* Result count */}
      {!!q && results.length > 0 && (
        <Text style={s.resultLabel}>
          {results.length} RESULT{results.length !== 1 ? 'S' : ''} FOR "{query.toUpperCase()}"
        </Text>
      )}

      {/* Empty */}
      {!!q && results.length === 0 && (
        <View style={s.empty}>
          <Text style={s.emptyIcon}>🔍</Text>
          <Text style={s.emptyTitle}>No results found</Text>
          <Text style={s.emptyHint}>Try "Pizza" or "Burger"</Text>
        </View>
      )}
    </View>
  );

  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />
      <View style={s.header}>
        <Text style={s.title}>Search <Text style={s.italic}>Menu</Text></Text>
      </View>
      <FlatList
        data={results}
        keyExtractor={i => String(i.id)}
        numColumns={2}
        ListHeaderComponent={Header}
        renderItem={({ item }) => <View style={{ width: CARD }}><FoodCard item={item} /></View>}
        contentContainerStyle={s.grid}
        columnWrapperStyle={s.row}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      />
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg },
  header: {
    paddingHorizontal: 20, paddingTop: 10, paddingBottom: 14,
    borderBottomWidth: 1, borderBottomColor: COLORS.border,
  },
  title: { color: COLORS.text, fontSize: 27, fontWeight: '700' },
  italic: { fontStyle: 'italic', fontWeight: '400' },
  barWrap: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: COLORS.surface, borderRadius: 12,
    borderWidth: 1, borderColor: COLORS.border,
    paddingHorizontal: 14, marginHorizontal: 14, marginTop: 14, gap: 10,
  },
  searchIcon: { fontSize: 16 },
  input: { flex: 1, color: COLORS.text, fontSize: 14, paddingVertical: 13 },
  clearBtn: { padding: 4 },
  clearTxt: { color: '#555', fontSize: 18 },
  label: {
    color: COLORS.muted, fontSize: 10, letterSpacing: 1.5,
    paddingHorizontal: 16, marginTop: 16, marginBottom: 10,
  },
  chips: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 14, gap: 8 },
  chip: {
    paddingHorizontal: 16, paddingVertical: 7, borderRadius: 20,
    borderWidth: 1, borderColor: COLORS.dim, backgroundColor: COLORS.surface,
  },
  chipTxt: { color: '#888', fontSize: 12 },
  resultLabel: {
    color: COLORS.accent, fontSize: 10, letterSpacing: 1.5,
    paddingHorizontal: 16, marginTop: 14, marginBottom: 6,
  },
  empty: { alignItems: 'center', padding: 50, gap: 10 },
  emptyIcon: { fontSize: 52 },
  emptyTitle: { color: COLORS.text, fontSize: 20, fontWeight: '700' },
  emptyHint: { color: COLORS.muted, fontSize: 13 },
  grid: { padding: 11, paddingBottom: 100 },
  row: { justifyContent: 'space-between' },
});
