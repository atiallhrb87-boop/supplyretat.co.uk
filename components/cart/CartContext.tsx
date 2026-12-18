'use client';

import React, { createContext, useContext, useState, useSyncExternalStore } from 'react';
import { Product, CartItem } from '@/lib/types';

interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  subtotalGBP: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const STORAGE_KEY = 'apex_cart_v1';
const EMPTY_ITEMS: CartItem[] = [];

let memoryItems: CartItem[] = [];
let isInitialized = false;
let listeners: Array<() => void> = [];

function getStoredItems(): CartItem[] {
  if (typeof window === 'undefined') return EMPTY_ITEMS;
  if (!isInitialized) {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      memoryItems = saved ? JSON.parse(saved) : [];
    } catch {
      memoryItems = [];
    }
    isInitialized = true;
  }
  return memoryItems;
}

function saveItems(newItems: CartItem[]) {
  memoryItems = newItems;
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newItems));
    } catch {
      // ignore
    }
  }
  for (const listener of listeners) {
    listener();
  }
}

function subscribe(callback: () => void) {
  listeners.push(callback);
  return () => {
    listeners = listeners.filter((l) => l !== callback);
  };
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const items = useSyncExternalStore(
    subscribe,
    getStoredItems,
    () => EMPTY_ITEMS
  );
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);

  const addToCart = (product: Product, quantity = 1) => {
    const current = getStoredItems();
    const existing = current.find((item) => item.product.id === product.id);
    let next: CartItem[];
    if (existing) {
      next = current.map((item) =>
        item.product.id === product.id
          ? { ...item, quantity: item.quantity + quantity }
          : item
      );
    } else {
      next = [...current, { product, quantity }];
    }
    saveItems(next);
    setIsCartOpen(true);
  };

  const removeFromCart = (productId: string) => {
    const current = getStoredItems();
    saveItems(current.filter((item) => item.product.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    const current = getStoredItems();
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    saveItems(
      current.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    saveItems([]);
  };

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotalGBP = items.reduce(
    (sum, item) => sum + item.product.priceGBP * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        subtotalGBP,
        isCartOpen,
        setIsCartOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
