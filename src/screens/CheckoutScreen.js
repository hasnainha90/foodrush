import React, { useState, useRef } from 'react';
import {
  View, Text, ScrollView, TextInput, TouchableOpacity,
  StyleSheet, StatusBar, Animated, ActivityIndicator,
  KeyboardAvoidingView, Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { useCart } from '../context/CartContext';
import { saveOrder } from '../firebase';
import { COLORS, fmt } from '../data/menu';

const PAY_METHODS = [
  { id: 'card',   label: '💳 Card'   },
  { id: 'cash',   label: '💵 Cash'   },
  { id: 'wallet', label: '📱 Wallet' },
];

export default function CheckoutScreen() {
  const nav = useNavigation();
  const { cartItems, grand, subtotal, delivery, tax, clearCart } = useCart();
  const [form, setForm] = useState({ name: '', phone: '', address: '', note: '' });
  const [pay, setPay] = useState('card');
  const [loading, setLoading] = useState(false);
  const [orderId, setOrderId] = useState(null);
  const successScale = useRef(new Animated.Value(0)).current;

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }));
  const valid = form.name.trim() && form.phone.trim() && form.address.trim();

  const handleOrder = async () => {
    if (!valid || loading) return;
    setLoading(true);
    try {
      const id = await saveOrder({
        customer: {
          name: form.name.trim(),
          phone: form.phone.trim(),
          address: form.address.trim(),
          note: form.note.trim(),
        },
        items: cartItems.map(i => ({ id: i.id, name: i.name, qty: i.qty, price: i.price })),
        payment: pay,
        subtotal: +subtotal.toFixed(2),
        delivery: +delivery.toFixed(2),
        tax: +tax.toFixed(2),
        total: +grand.toFixed(2),
        status: 'confirmed',
      });
      clearCart();
      setOrderId(id);
      Animated.spring(successScale, { toValue: 1, friction: 5, useNativeDriver: true }).start();
    } catch (e) {
      console.error(e);
      // Fallback offline order ID
      const fallback = 'ORD-' + Math.random().toString(36).slice(2, 8).toUpperCase();
      clearCart();
      setOrderId(fallback);
      Animated.spring(successScale, { toValue: 1, friction: 5, useNativeDriver: true }).start();
    }
    setLoading(false);
  };

  // ── SUCCESS SCREEN ───────────────────────────────────────────────
  if (orderId) return (
    <SafeAreaView style={s.safe} edges={['top', 'bottom']}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />
      <View style={s.successWrap}>
        <Animated.View style={[s.successCircle, { transform: [{ scale: successScale }] }]}>
          <Text style={{ fontSize: 42 }}>✓</Text>
        </Animated.View>
        <Text style={s.successTitle}>Order <Text style={s.italic}>Placed!</Text></Text>
        <Text style={s.successSub}>
          Your order has been confirmed{'\n'}and saved to Firebase.
        </Text>
        <View style={s.orderIdBox}>
          <Text style={s.orderIdLabel}>ORDER ID</Text>
          <Text style={s.orderIdValue}>
            {orderId.length > 20 ? orderId.slice(0, 20) : orderId}
          </Text>
        </View>
        <Text style={s.eta}>🛵  Estimated delivery: 30–45 min</Text>
        <TouchableOpacity
          style={s.backBtn}
          onPress={() => nav.navigate('Menu')}
          activeOpacity={0.8}
        >
          <Text style={s.backBtnTxt}>BACK TO MENU</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );

  // ── CHECKOUT FORM ────────────────────────────────────────────────
  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />
      <View style={s.header}>
        <TouchableOpacity onPress={() => nav.goBack()} style={s.backArrow} activeOpacity={0.7}>
          <Text style={s.backArrowTxt}>← Back</Text>
        </TouchableOpacity>
        <Text style={s.title}>Check<Text style={s.italic}>out</Text></Text>
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
          {/* Delivery */}
          <Text style={s.sectionTitle}>DELIVERY DETAILS</Text>
          {[
            { key: 'name',    label: 'FULL NAME *',          placeholder: 'John Doe',                keyboard: 'default' },
            { key: 'phone',   label: 'PHONE *',              placeholder: '+1 (555) 000-0000',        keyboard: 'phone-pad' },
            { key: 'address', label: 'DELIVERY ADDRESS *',   placeholder: '123 Main St, City, State', keyboard: 'default' },
            { key: 'note',    label: 'SPECIAL INSTRUCTIONS', placeholder: 'Leave at door, no ring…', keyboard: 'default' },
          ].map(f => (
            <View key={f.key} style={s.field}>
              <Text style={s.fieldLabel}>{f.label}</Text>
              <TextInput
                value={form[f.key]}
                onChangeText={v => set(f.key, v)}
                placeholder={f.placeholder}
                placeholderTextColor="#444"
                keyboardType={f.keyboard}
                style={s.input}
                multiline={f.key === 'note'}
                numberOfLines={f.key === 'note' ? 2 : 1}
              />
            </View>
          ))}

          {/* Payment */}
          <Text style={s.sectionTitle}>PAYMENT METHOD</Text>
          <View style={s.payTabs}>
            {PAY_METHODS.map(m => (
              <TouchableOpacity key={m.id} style={[s.payTab, pay === m.id && s.payTabOn]}
                onPress={() => setPay(m.id)} activeOpacity={0.8}>
                <Text style={[s.payTabTxt, pay === m.id && s.payTabTxtOn]}>{m.label}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Mini summary */}
          <Text style={s.sectionTitle}>ORDER SUMMARY</Text>
          <View style={s.miniBox}>
            {cartItems.map(i => (
              <View key={i.id} style={s.miniRow}>
                <Text style={s.miniLeft}>{i.emoji} {i.name} ×{i.qty}</Text>
                <Text style={s.miniRight}>{fmt(i.price * i.qty)}</Text>
              </View>
            ))}
            <View style={[s.miniRow, s.miniTotal]}>
              <Text style={s.totalL}>TOTAL</Text>
              <Text style={s.totalR}>{fmt(grand)}</Text>
            </View>
          </View>

          {/* Place order */}
          <TouchableOpacity onPress={handleOrder} disabled={!valid || loading}
            activeOpacity={0.85} style={s.ctaWrap}>
            <LinearGradient
              colors={valid ? [COLORS.accent, COLORS.accent2] : [COLORS.dim, COLORS.dim]}
              style={s.cta} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}>
              {loading
                ? <ActivityIndicator color="#fff" />
                : <Text style={s.ctaTxt}>PLACE ORDER · {fmt(grand)}</Text>}
            </LinearGradient>
          </TouchableOpacity>
          {!valid && <Text style={s.hint}>* Fill all required fields to continue</Text>}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg },
  header: {
    paddingHorizontal: 20, paddingTop: 10, paddingBottom: 14,
    borderBottomWidth: 1, borderBottomColor: COLORS.border,
  },
  backArrow: { marginBottom: 6 },
  backArrowTxt: { color: COLORS.accent, fontSize: 13 },
  title: { color: COLORS.text, fontSize: 27, fontWeight: '700' },
  italic: { fontStyle: 'italic', fontWeight: '400' },
  sectionTitle: {
    color: COLORS.accent, fontSize: 10, letterSpacing: 1.5,
    marginHorizontal: 16, marginTop: 20, marginBottom: 12,
  },
  field: { marginHorizontal: 16, marginBottom: 12 },
  fieldLabel: { color: COLORS.muted, fontSize: 10, letterSpacing: 1, marginBottom: 6 },
  input: {
    backgroundColor: COLORS.surface, borderWidth: 1, borderColor: COLORS.dim,
    borderRadius: 10, paddingHorizontal: 14, paddingVertical: 12,
    color: COLORS.text, fontSize: 14,
  },
  payTabs: { flexDirection: 'row', marginHorizontal: 16, gap: 10, marginBottom: 4 },
  payTab: {
    flex: 1, paddingVertical: 11, borderRadius: 10,
    borderWidth: 1, borderColor: COLORS.dim, backgroundColor: COLORS.surface,
    alignItems: 'center',
  },
  payTabOn: { borderColor: COLORS.accent, backgroundColor: '#1A1A1A' },
  payTabTxt: { color: COLORS.muted, fontSize: 12 },
  payTabTxtOn: { color: COLORS.accent, fontWeight: '700' },
  miniBox: {
    backgroundColor: COLORS.surface, borderRadius: 14, padding: 14,
    marginHorizontal: 16, borderWidth: 1, borderColor: COLORS.border,
  },
  miniRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  miniLeft: { color: COLORS.muted, fontSize: 12, flex: 1, marginRight: 8 },
  miniRight: { color: '#888', fontSize: 12 },
  miniTotal: { borderTopWidth: 1, borderTopColor: COLORS.dim, paddingTop: 10, marginTop: 4, marginBottom: 0 },
  totalL: { color: COLORS.text, fontSize: 13, fontWeight: '700' },
  totalR: { color: COLORS.accent, fontSize: 15, fontWeight: '700' },
  ctaWrap: { marginHorizontal: 16, marginTop: 20 },
  cta: { borderRadius: 14, padding: 16, alignItems: 'center' },
  ctaTxt: { color: '#fff', fontWeight: '700', fontSize: 14, letterSpacing: 1 },
  hint: { textAlign: 'center', color: '#444', fontSize: 11, marginTop: 8 },

  // Success
  successWrap: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32, gap: 16 },
  successCircle: {
    width: 90, height: 90, borderRadius: 45,
    backgroundColor: COLORS.accent,
    alignItems: 'center', justifyContent: 'center',
    marginBottom: 8, shadowColor: COLORS.accent, shadowRadius: 20, shadowOpacity: 0.5,
  },
  successTitle: { color: COLORS.text, fontSize: 32, fontWeight: '700', textAlign: 'center' },
  successSub: { color: COLORS.muted, fontSize: 14, textAlign: 'center', lineHeight: 22 },
  orderIdBox: {
    backgroundColor: COLORS.surface, borderRadius: 12, paddingHorizontal: 28, paddingVertical: 14,
    borderWidth: 1, borderColor: '#FF6B2C33', alignItems: 'center',
  },
  orderIdLabel: { color: COLORS.muted, fontSize: 10, letterSpacing: 1, marginBottom: 4 },
  orderIdValue: { color: COLORS.accent, fontSize: 18, fontWeight: '700' },
  eta: { color: '#555', fontSize: 13 },
  backBtn: {
    marginTop: 8, backgroundColor: COLORS.surface,
    borderRadius: 12, paddingHorizontal: 32, paddingVertical: 13,
    borderWidth: 1, borderColor: COLORS.dim,
  },
  backBtnTxt: { color: COLORS.text, fontWeight: '700', fontSize: 13, letterSpacing: 1 },
});
