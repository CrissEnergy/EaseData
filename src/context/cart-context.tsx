'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { Product } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

export type CartItem = {
  product: Product;
  quantity: number;
};

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, newQuantity: number) => void;
  clearCart: () => void;
  cartCount: number;
  walletBalance: number;
  depositFunds: (amount: number) => void;
  payWithWallet: (amount: number) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [walletBalance, setWalletBalance] = useState<number>(250.75); // Initial balance for demo
  const { toast } = useToast();

  useEffect(() => {
    try {
      const storedCart = localStorage.getItem('cart');
      if (storedCart) {
        setCartItems(JSON.parse(storedCart));
      }
      const storedWallet = localStorage.getItem('walletBalance');
      if (storedWallet) {
        setWalletBalance(JSON.parse(storedWallet));
      }
    } catch (error) {
      console.error("Failed to parse from localStorage", error);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('walletBalance', JSON.stringify(walletBalance));
  }, [walletBalance]);

  const addToCart = (product: Product, quantity: number = 1) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.product.id === product.id);
      if (existingItem) {
        const newQuantity = existingItem.quantity + quantity;
        if (newQuantity > product.stock) {
            toast({
                variant: 'destructive',
                title: 'Stock limit reached',
                description: `You cannot add more than ${product.stock} items of ${product.name}.`,
            });
            return prevItems;
        }
        return prevItems.map(item =>
          item.product.id === product.id ? { ...item, quantity: newQuantity } : item
        );
      }
      return [...prevItems, { product, quantity }];
    });
    toast({
      title: 'Item added to cart',
      description: `${product.name} has been added.`,
    });
  };

  const removeFromCart = (productId: string) => {
    setCartItems(prevItems => prevItems.filter(item => item.product.id !== productId));
     toast({
      title: 'Item removed',
      description: `The item has been removed from your cart.`,
    });
  };

  const updateQuantity = (productId: string, newQuantity: number) => {
    setCartItems(prevItems => {
        const itemToUpdate = prevItems.find(item => item.product.id === productId);
        if (!itemToUpdate) return prevItems;

        if (newQuantity < 1) {
            return prevItems.filter(item => item.product.id !== productId);
        }

        if (newQuantity > itemToUpdate.product.stock) {
            toast({
                variant: 'destructive',
                title: 'Stock limit reached',
                description: `Only ${itemToUpdate.product.stock} items available.`,
            });
            return prevItems;
        }

        return prevItems.map(item =>
            item.product.id === productId ? { ...item, quantity: newQuantity } : item
        );
    });
  };
  
  const clearCart = () => {
    setCartItems([]);
  };

  const depositFunds = (amount: number) => {
    setWalletBalance(prevBalance => prevBalance + amount);
  };

  const payWithWallet = (amount: number) => {
    setWalletBalance(prevBalance => prevBalance - amount);
  };

  const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateQuantity, clearCart, cartCount, walletBalance, depositFunds, payWithWallet }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
