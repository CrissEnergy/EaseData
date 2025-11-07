
'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { Product, Order, Transaction, DataBundle, Coupon, Customer, Wallet } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { useAuth, useUser, useDoc, useMemoFirebase, updateDocumentNonBlocking } from '@/firebase';
import { addDocumentNonBlocking } from '@/firebase';
import { collection, serverTimestamp, doc, DocumentReference } from 'firebase/firestore';
import { useFirestore } from '@/firebase';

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
  isWalletLoading: boolean;
  depositFunds: (amount: number) => void;
  payWithWallet: (amount: number, cartItems: CartItem[]) => void;
  purchaseDataBundle: (bundle: DataBundle) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const { toast } = useToast();
  const firestore = useFirestore();
  const { user } = useUser();
  
  const walletDocRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, 'users', user.uid, 'wallet', user.uid);
  }, [firestore, user]);

  const { data: walletData, isLoading: isWalletLoading } = useDoc<Wallet>(walletDocRef);
  const walletBalance = walletData?.balance ?? 0;

  useEffect(() => {
    try {
      const storedCart = localStorage.getItem('cart');
      if (storedCart) setCartItems(JSON.parse(storedCart));
    } catch (error) {
      console.error("Failed to parse cart from localStorage", error);
    }
  }, []);

  useEffect(() => { localStorage.setItem('cart', JSON.stringify(cartItems)); }, [cartItems]);
  
  const addToCart = (product: Product, quantity: number = 1) => {
    // Create a version of the product without the reviews to save space in localStorage
    const { reviews, ...productForCart } = product;

    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.product.id === productForCart.id);
      if (existingItem) {
        const newQuantity = existingItem.quantity + quantity;
        if (newQuantity > productForCart.inventory) {
            toast({
                variant: 'destructive',
                title: 'Stock limit reached',
                description: `You cannot add more than ${productForCart.inventory} items of ${productForCart.name}.`,
            });
            return prevItems;
        }
        return prevItems.map(item =>
          item.product.id === productForCart.id ? { ...item, quantity: newQuantity } : item
        );
      }
      return [...prevItems, { product: productForCart as Product, quantity }];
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

        if (newQuantity > itemToUpdate.product.inventory) {
            toast({
                variant: 'destructive',
                title: 'Stock limit reached',
                description: `Only ${itemToUpdate.product.inventory} items available.`,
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

  const addTransaction = (transaction: Omit<Transaction, 'id' | 'date' | 'userId'>) => {
    if (!user || !firestore) return;
    const transactionsCollection = collection(firestore, 'users', user.uid, 'transactions');
    addDocumentNonBlocking(transactionsCollection, {
        ...transaction,
        userId: user.uid,
        date: new Date().toISOString()
    });
  };

  const depositFunds = (amount: number) => {
    if (!walletDocRef || walletData === undefined) return;
    const newBalance = (walletData?.balance || 0) + amount;
    updateDocumentNonBlocking(walletDocRef, { balance: newBalance });
    
    addTransaction({
      type: 'Deposit',
      description: 'Paystack Deposit',
      amount: amount,
    });
  };

  const payWithWallet = (amount: number, cartItems: CartItem[]) => {
    if (!user || !firestore || !walletDocRef || walletData === undefined) {
        toast({ variant: 'destructive', title: 'Error', description: 'Could not process payment. Please try again.' });
        return;
    }
    const newBalance = walletData.balance - amount;
    updateDocumentNonBlocking(walletDocRef, { balance: newBalance });
    
    const newOrder = {
      order: `ORD-${Date.now().toString().slice(-6)}`,
      customer: user.displayName || user.email || 'Anonymous',
      userId: user.uid,
      email: user.email,
      phone: user.phoneNumber || '',
      date: new Date().toISOString(),
      status: "Pending",
      total: amount,
      items: cartItems.reduce((sum, item) => sum + item.quantity, 0),
      products: cartItems.map(item => ({ id: item.product.id, name: item.product.name, quantity: item.quantity })),
      type: 'Product',
    };
    
    const ordersCollection = collection(firestore, 'users', user.uid, 'orders');
    addDocumentNonBlocking(ordersCollection, newOrder);

    addTransaction({
        type: 'Purchase',
        description: `Order ${newOrder.order}`,
        amount: -amount,
    });
  };

  const purchaseDataBundle = (bundle: DataBundle) => {
    if (!user || !firestore || !walletDocRef || walletData === undefined) {
        toast({ variant: 'destructive', title: 'Not logged in', description: 'You must be logged in to purchase a bundle.' });
        return;
    }
    if (bundle.price > walletBalance) {
      toast({
        variant: 'destructive',
        title: 'Insufficient Funds',
        description: `You need GH₵${bundle.price.toFixed(2)} but you only have GH₵${walletBalance.toFixed(2)}.`,
      });
      return;
    }
    
    const newBalance = walletData.balance - bundle.price;
    updateDocumentNonBlocking(walletDocRef, { balance: newBalance });


    const newOrder = {
      order: `ORD-BUNDLE-${Date.now().toString().slice(-6)}`,
      customer: user.displayName || user.email || 'Anonymous',
      userId: user.uid,
      email: user.email,
      phone: user.phoneNumber || '',
      date: new Date().toISOString(),
      status: "Delivered", // Instant delivery for bundles
      total: bundle.price,
      items: 1,
      products: [{ id: bundle.id, name: bundle.packageName, quantity: 1 }],
      type: 'Bundle',
    };
    
    const ordersCollection = collection(firestore, 'users', user.uid, 'orders');
    addDocumentNonBlocking(ordersCollection, newOrder);


    addTransaction({
      type: 'Data Bundle Purchase',
      description: `${bundle.provider} - ${bundle.packageName}`,
      amount: -bundle.price,
    });

    toast({
      title: 'Bundle Purchased',
      description: `GH₵${bundle.price.toFixed(2)} has been deducted for your ${bundle.packageName} bundle.`,
    });
  };

  const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateQuantity, clearCart, cartCount, walletBalance, isWalletLoading, depositFunds, payWithWallet, purchaseDataBundle }}>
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

    