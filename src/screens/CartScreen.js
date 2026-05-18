import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet, StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { useCart } from '../context/CartContext';
import { COLORS, fmt } from '../data/menu';

export default function CartScreen() {
  const nav = useNavigation();
  const { cartItems, cartCount, subtotal, delivery, tax, grand, changeQty, removeFromCart } = useCart();

  if (cartCount === 0) return (
    <SafeAreaView style={s.safe} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />
      <View style={s.header}>
        <Text style={s.title}>Your <Text style={s.italic}>Cart</Text></Text>
      </View>
      <View style={s.emptyWrap}>
        <Text style={s.emptyIcon}>🛒</Text>
        <Text style={s.emptyTitle}>Your cart is{'\n'}<Text style={s.italic}>empty</Text></Text>
        <Text style={s.emptyHint}>Add delicious items from the menu</Text>
        <TouchableOpacity style={s.browseBtn} onPress={() => nav.navigate('Menu')} activeOpacity={0.8}>
          <Text style={s.browseTxt}>BROWSE MENU →</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );

  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />
      <View style={s.header}>
        <Text style={s.title}>Your <Text style={s.italic}>Cart</Text></Text>
        <Text style={s.sub}>{cartCount} ITEMS</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        <View style={s.list}>
          {cartItems.map(item => (
            <View key={item.id} style={s.item}>
              <Text style={s.itemEmoji}>{item.emoji}</Text>
              <View style={s.itemInfo}>
                <Text style={s.itemName} numberOfLines={1}>{item.name}</Text>
                <Text style={s.itemPrice}>{fmt(item.price * item.qty)}</Text>
              </View>
              <View style={s.qtyRow}>
                <TouchableOpacity style={s.qBtn} onPress={() => changeQty(item.id, -1)} activeOpacity={0.7}>
                  <Text style={s.qBtnTxt}>−</Text>
                </TouchableOpacity>
                <Text style={s.qNum}>{item.qty}</Text>
                <TouchableOpacity style={s.qBtn} onPress={() => changeQty(item.id, 1)} activeOpacity={0.7}>
                  <Text style={s.qBtnTxt}>+</Text>
                </TouchableOpacity>
                <TouchableOpacity style={s.rmBtn} onPress={() => removeFromCart(item.id)} activeOpacity={0.7}>
                  <Text style={s.rmTxt}>✕</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>

        {/* Summary */}
        <View style={s.summary}>
          {[['Subtotal', subtotal], ['Delivery', delivery], ['Tax (8%)', tax]].map(([l, v]) => (
            <View key={l} style={s.sumRow}>
              <Text style={s.sumLabel}>{l}</Text>
              <Text style={s.sumValue}>{fmt(v)}</Text>
            </View>
          ))}
          <View style={[s.sumRow, s.totalRow]}>
            <Text style={s.totalLabel}>TOTAL</Text>
            <Text style={s.totalValue}>{fmt(grand)}</Text>
          </View>
        </View>

        <TouchableOpacity onPress={() => nav.navigate('Checkout')} activeOpacity={0.85} style={s.ctaWrap}>
          <LinearGradient colors={[COLORS.accent, COLORS.accent2]} style={s.cta} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}>
            <Text style={s.ctaTxt}>PROCEED TO CHECKOUT →</Text>
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>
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
  sub: { color: COLORS.muted, fontSize: 10, letterSpacing: 1.5, marginTop: 2 },
  emptyWrap: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 30, gap: 12 },
  emptyIcon: { fontSize: 64 },
  emptyTitle: { color: COLORS.text, fontSize: 24, fontWeight: '700', textAlign: 'center', lineHeight: 32 },
  emptyHint: { color: COLORS.muted, fontSize: 14, textAlign: 'center' },
  browseBtn: { marginTop: 8, backgroundColor: COLORS.accent, borderRadius: 12, paddingHorizontal: 28, paddingVertical: 13 },
  browseTxt: { color: '#fff', fontWeight: '700', fontSize: 13, letterSpacing: 1 },
  list: { padding: 14, gap: 10 },
  item: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: COLORS.surface, borderRadius: 14, padding: 13,
    borderWidth: 1, borderColor: COLORS.border, gap: 12,
  },
  itemEmoji: { fontSize: 30 },
  itemInfo: { flex: 1 },
  itemName: { color: COLORS.text, fontSize: 13, fontWeight: '600' },
  itemPrice: { color: COLORS.accent, fontSize: 12, marginTop: 2 },
  qtyRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  qBtn: {
    width: 28, height: 28, borderRadius: 8,
    borderWidth: 1, borderColor: COLORS.dim,
    backgroundColor: '#1A1A1A', alignItems: 'center', justifyContent: 'center',
  },
  qBtnTxt: { color: COLORS.accent, fontSize: 16, fontWeight: '700' },
  qNum: { color: COLORS.text, fontSize: 14, minWidth: 20, textAlign: 'center' },
  rmBtn: { width: 28, height: 28, borderRadius: 8, backgroundColor: '#1A1A1A', alignItems: 'center', justifyContent: 'center', marginLeft: 2 },
  rmTxt: { color: '#555', fontSize: 14 },
  summary: {
    backgroundColor: COLORS.surface, borderRadius: 14, padding: 16,
    marginHorizontal: 14, marginBottom: 16, borderWidth: 1, borderColor: COLORS.border,
  },
  sumRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  sumLabel: { color: COLORS.muted, fontSize: 13 },
  sumValue: { color: '#888', fontSize: 13 },
  totalRow: { borderTopWidth: 1, borderTopColor: COLORS.dim, paddingTop: 10, marginTop: 4, marginBottom: 0 },
  totalLabel: { color: COLORS.text, fontSize: 14, fontWeight: '700' },
  totalValue: { color: COLORS.accent, fontSize: 17, fontWeight: '700' },
  ctaWrap: { marginHorizontal: 14 },
  cta: { borderRadius: 14, padding: 16, alignItems: 'center' },
  ctaTxt: { color: '#fff', fontWeight: '700', fontSize: 14, letterSpacing: 1 },
});
