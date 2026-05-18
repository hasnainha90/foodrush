import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useCart } from '../context/CartContext';
import { COLORS } from '../data/menu';
import HomeScreen     from '../screens/HomeScreen';
import SearchScreen   from '../screens/SearchScreen';
import CartScreen     from '../screens/CartScreen';
import CheckoutScreen from '../screens/CheckoutScreen';

const Tab   = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function TabIcon({ icon, label, focused }) {
  return (
    <View style={st.tabIcon}>
      <Text style={[st.icon, focused && st.iconOn]}>{icon}</Text>
      <Text style={[st.label, focused && st.labelOn]}>{label}</Text>
    </View>
  );
}

function CartTabIcon({ focused }) {
  const { cartCount } = useCart();
  return (
    <View style={st.tabIcon}>
      <View>
        <Text style={[st.icon, focused && st.iconOn]}>◫</Text>
        {cartCount > 0 && (
          <View style={st.badge}>
            <Text style={st.badgeTxt}>{cartCount > 9 ? '9+' : cartCount}</Text>
          </View>
        )}
      </View>
      <Text style={[st.label, focused && st.labelOn]}>CART</Text>
    </View>
  );
}

function CartStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="CartMain"  component={CartScreen} />
      <Stack.Screen name="Checkout"  component={CheckoutScreen} />
    </Stack.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarStyle: {
            backgroundColor: '#0D0D0D',
            borderTopColor: COLORS.border,
            borderTopWidth: 1,
            height: 70,
            paddingBottom: 10,
          },
          tabBarShowLabel: false,
        }}
      >
        <Tab.Screen
          name="Menu"
          component={HomeScreen}
          options={{ tabBarIcon: ({ focused }) => <TabIcon icon="⊞" label="MENU" focused={focused} /> }}
        />
        <Tab.Screen
          name="Search"
          component={SearchScreen}
          options={{ tabBarIcon: ({ focused }) => <TabIcon icon="◎" label="SEARCH" focused={focused} /> }}
        />
        <Tab.Screen
          name="Cart"
          component={CartStack}
          options={{ tabBarIcon: ({ focused }) => <CartTabIcon focused={focused} /> }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const st = StyleSheet.create({
  tabIcon: { alignItems: 'center', gap: 3 },
  icon: { fontSize: 22, color: COLORS.muted },
  iconOn: { color: COLORS.accent },
  label: { fontSize: 9, color: COLORS.muted, letterSpacing: 1 },
  labelOn: { color: COLORS.accent },
  badge: {
    position: 'absolute', top: -4, right: -8,
    backgroundColor: COLORS.red, borderRadius: 9,
    width: 17, height: 17, alignItems: 'center', justifyContent: 'center',
  },
  badgeTxt: { color: '#fff', fontSize: 9, fontWeight: '700' },
});
