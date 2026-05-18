import React, { useState } from 'react';
import {
  View, Text, ScrollView, FlatList, TouchableOpacity,
  StyleSheet, StatusBar, Dimensions, Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import FoodCard from '../components/FoodCard';
import { MENU, CATEGORIES, COLORS, fmt } from '../data/menu';
import { useCart } from '../context/CartContext';

const { width } = Dimensions.get('window');
const CARD = (width - 32) / 2;

export default function HomeScreen() {
  const [cat, setCat] = useState('All');
  const navigation = useNavigation();
  const { cartCount, grand } = useCart();

  const items = cat === 'All' ? MENU : MENU.filter(i => i.category === cat);

  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />

      {/* Header */}
      <View style={s.header}>
        <Text style={s.tag}>◉ DELIVERING NOW</Text>
        <Text style={s.title}>Awais <Text style={s.italic}>Restaurant</Text></Text>
      </View>

      {/* Categories */}
      <View style={s.catWrap}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.catScroll}>
          {CATEGORIES.map(c => (
            <TouchableOpacity key={c} onPress={() => setCat(c)}
              style={[s.pill, cat === c && s.pillOn]} activeOpacity={0.8}>
              <Text style={[s.pillTxt, cat === c && s.pillTxtOn]}>{c}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Grid */}
      <FlatList
        data={items}
        keyExtractor={i => String(i.id)}
        numColumns={2}
        renderItem={({ item }) => <View style={{ width: CARD }}><FoodCard item={item} /></View>}
        contentContainerStyle={[s.grid, cartCount > 0 && { paddingBottom: 110 }]}
        columnWrapperStyle={s.row}
        showsVerticalScrollIndicator={false}
      />

      {/* Floating Checkout Button — shows when cart has items */}
      {cartCount > 0 && (
        <View style={s.floatingWrap}>
          <TouchableOpacity
            onPress={() => navigation.navigate('Cart')}
            activeOpacity={0.9}
          >
            <LinearGradient
              colors={[COLORS.accent, COLORS.accent2]}
              style={s.floatingBtn}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              {/* Left: item count */}
              <View style={s.floatingBadge}>
                <Text style={s.floatingBadgeTxt}>{cartCount}</Text>
              </View>

              {/* Center: label */}
              <Text style={s.floatingLabel}>PROCEED TO CHECKOUT</Text>

              {/* Right: total */}
              <Text style={s.floatingPrice}>{fmt(grand)}</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg },
  header: {
    paddingHorizontal: 20, paddingTop: 10, paddingBottom: 16,
    borderBottomWidth: 1, borderBottomColor: COLORS.border,
  },
  tag: { color: COLORS.accent, fontSize: 10, letterSpacing: 2, marginBottom: 5 },
  title: { color: COLORS.text, fontSize: 27, fontWeight: '700', lineHeight: 33 },
  italic: { fontStyle: 'italic', fontWeight: '400' },
  catWrap: { borderBottomWidth: 1, borderBottomColor: COLORS.border },
  catScroll: { paddingHorizontal: 14, paddingVertical: 12, gap: 8 },
  pill: {
    paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20,
    borderWidth: 1, borderColor: COLORS.dim, backgroundColor: COLORS.surface,
  },
  pillOn: { backgroundColor: COLORS.accent, borderColor: COLORS.accent },
  pillTxt: { color: COLORS.muted, fontSize: 12 },
  pillTxtOn: { color: '#fff', fontWeight: '700' },
  grid: { padding: 11, paddingBottom: 30 },
  row: { justifyContent: 'space-between' },

  // Floating button
  floatingWrap: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    right: 16,
  },
  floatingBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 16,
    shadowColor: COLORS.accent,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 10,
  },
  floatingBadge: {
    backgroundColor: 'rgba(255,255,255,0.25)',
    borderRadius: 10,
    width: 28, height: 28,
    alignItems: 'center', justifyContent: 'center',
  },
  floatingBadgeTxt: { color: '#fff', fontWeight: '700', fontSize: 13 },
  floatingLabel: {
    color: '#fff', fontWeight: '700', fontSize: 13, letterSpacing: 0.5,
    flex: 1, textAlign: 'center',
  },
  floatingPrice: { color: '#fff', fontWeight: '700', fontSize: 14 },
});