import React, { useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, fmt } from '../data/menu';
import { useCart } from '../context/CartContext';

export default function FoodCard({ item }) {
  const { addToCart, getQty } = useCart();
  const scale = useRef(new Animated.Value(1)).current;
  const qty = getQty(item.id);

  const handleAdd = () => {
    addToCart(item);
    Animated.sequence([
      Animated.timing(scale, { toValue: 1.3, duration: 100, useNativeDriver: true }),
      Animated.spring(scale, { toValue: 1, friction: 4, useNativeDriver: true }),
    ]).start();
  };

  return (
    <View style={styles.card}>
      <LinearGradient colors={['#1A1A1A', '#121212']} style={styles.emojiBox}>
        <Text style={styles.emoji}>{item.emoji}</Text>
        {item.hot && <View style={styles.hotBadge}><Text style={styles.hotText}>🔥 HOT</Text></View>}
      </LinearGradient>
      <View style={styles.body}>
        <Text style={styles.name} numberOfLines={2}>{item.name}</Text>
        <Text style={styles.desc} numberOfLines={2}>{item.desc}</Text>
        <View style={styles.meta}>
          <Text style={styles.metaTxt}>⏱ {item.time}</Text>
          <Text style={styles.metaTxt}>◈ {item.calories}cal</Text>
        </View>
        <View style={styles.footer}>
          <Text style={styles.price}>{fmt(item.price)}</Text>
          <TouchableOpacity onPress={handleAdd} activeOpacity={0.7}>
            <Animated.View style={[styles.addBtn, qty > 0 && styles.addBtnOn, { transform: [{ scale }] }]}>
              <Text style={[styles.addTxt, qty > 0 && styles.addTxtOn]}>
                {qty > 0 ? qty : '+'}
              </Text>
            </Animated.View>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1, backgroundColor: COLORS.surface, borderRadius: 16,
    borderWidth: 1, borderColor: COLORS.border, overflow: 'hidden', margin: 5,
  },
  emojiBox: {
    height: 88, alignItems: 'center', justifyContent: 'center',
  },
  emoji: { fontSize: 44 },
  hotBadge: {
    position: 'absolute', top: 8, right: 8,
    backgroundColor: COLORS.red, borderRadius: 20,
    paddingHorizontal: 7, paddingVertical: 2,
  },
  hotText: { color: '#fff', fontSize: 9, fontWeight: '700' },
  body: { padding: 11 },
  name: { color: COLORS.text, fontSize: 13, fontWeight: '600', lineHeight: 18, marginBottom: 3 },
  desc: { color: '#555', fontSize: 11, lineHeight: 15, marginBottom: 5 },
  meta: { flexDirection: 'row', gap: 8, marginBottom: 8 },
  metaTxt: { color: '#444', fontSize: 10 },
  footer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  price: { color: COLORS.accent, fontSize: 15, fontWeight: '700' },
  addBtn: {
    width: 30, height: 30, borderRadius: 8,
    borderWidth: 1, borderColor: COLORS.dim,
    backgroundColor: '#1A1A1A',
    alignItems: 'center', justifyContent: 'center',
  },
  addBtnOn: { backgroundColor: COLORS.accent, borderColor: COLORS.accent },
  addTxt: { color: COLORS.accent, fontSize: 18, fontWeight: '700', lineHeight: 22 },
  addTxtOn: { color: '#fff', fontSize: 13, lineHeight: 18 },
});
