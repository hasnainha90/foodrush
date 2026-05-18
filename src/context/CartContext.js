import React, { createContext, useContext, useState, useCallback } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cart, setCart] = useState({});

  const addToCart = useCallback((item) => {
    setCart(prev => {
      const ex = prev[item.id];
      return { ...prev, [item.id]: ex ? { ...ex, qty: ex.qty + 1 } : { ...item, qty: 1 } };
    });
  }, []);

  const removeFromCart = useCallback((id) => {
    setCart(prev => { const n = { ...prev }; delete n[id]; return n; });
  }, []);

  const changeQty = useCallback((id, delta) => {
    setCart(prev => {
      const item = prev[id];
      if (!item) return prev;
      const qty = item.qty + delta;
      if (qty <= 0) { const n = { ...prev }; delete n[id]; return n; }
      return { ...prev, [id]: { ...item, qty } };
    });
  }, []);

  const clearCart = useCallback(() => setCart({}), []);

  const cartItems = Object.values(cart);
  const cartCount = cartItems.reduce((s, i) => s + i.qty, 0);
  const subtotal  = cartItems.reduce((s, i) => s + i.price * i.qty, 0);
  const delivery  = subtotal > 0 ? 2.99 : 0;
  const tax       = subtotal * 0.08;
  const grand     = subtotal + delivery + tax;
  const getQty    = (id) => cart[id]?.qty || 0;

  return (
    <CartContext.Provider value={{
      cart, cartItems, cartCount, subtotal, delivery, tax, grand,
      addToCart, removeFromCart, changeQty, clearCart, getQty,
    }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
