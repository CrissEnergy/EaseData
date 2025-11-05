
'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { Product, Order } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { mockAdminOrders as initialOrders, mockProducts as initialProducts } from '@/lib/data';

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
  payWithWallet: (amount: number, cartItems: CartItem[]) => void;
  orders: Order[];
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  getOrdersForCurrentUser: () => Order[];
  products: Product[];
  addProduct: (product: Product) => void;
  updateProduct: (productId: string, updatedProduct: Product) => void;
  deleteProduct: (productId: string) => void;
  toggleFeatured: (productId: string) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

// Mock current user
const MOCK_USER_ID = "alex.doe@example.com";

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [walletBalance, setWalletBalance] = useState<number>(250.75);
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const { toast } = useToast();

  useEffect(() => {
    try {
      const storedCart = localStorage.getItem('cart');
      if (storedCart) setCartItems(JSON.parse(storedCart));

      const storedWallet = localStorage.getItem('walletBalance');
      if (storedWallet) setWalletBalance(JSON.parse(storedWallet));

      const storedOrders = localStorage.getItem('orders');
      if (storedOrders) {
        setOrders(JSON.parse(storedOrders));
      } else {
        setOrders(initialOrders);
      }

      const storedProducts = localStorage.getItem('products');
      if (storedProducts) {
        setProducts(JSON.parse(storedProducts));
      } else {
        setProducts(initialProducts);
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

   useEffect(() => {
    localStorage.setItem('orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('products', JSON.stringify(products));
  }, [products]);

  const addProduct = (product: Product) => {
    setProducts(prevProducts => [product, ...prevProducts]);
  };

  const updateProduct = (productId: string, updatedProduct: Product) => {
    setProducts(prevProducts => prevProducts.map(p => p.id === productId ? updatedProduct : p));
  };

  const deleteProduct = (productId: string) => {
    setProducts(prevProducts => prevProducts.filter(p => p.id !== productId));
  };
  
  const toggleFeatured = (productId: string) => {
    setProducts(prevProducts =>
      prevProducts.map(p =>
        p.id === productId ? { ...p, featured: !p.featured } : p
      )
    );
  };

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

  const payWithWallet = (amount: number, cartItems: CartItem[]) => {
    setWalletBalance(prevBalance => prevBalance - amount);
    
    // Create new order
    const newOrder: Order = {
      order: `ORD-${Date.now().toString().slice(-6)}`,
      customer: "Alex Doe",
      email: MOCK_USER_ID,
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
      status: "Pending",
      total: amount,
      items: cartItems.length,
    };
    setOrders(prevOrders => [newOrder, ...prevOrders]);
  };

  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders(prevOrders => 
        prevOrders.map(o => o.order === orderId ? {...o, status} : o)
    );
  };

  const getOrdersForCurrentUser = () => {
    return orders.filter(o => o.email === MOCK_USER_ID);
  }

  const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateQuantity, clearCart, cartCount, walletBalance, depositFunds, payWithWallet, orders, updateOrderStatus, getOrdersForCurrentUser, products, addProduct, updateProduct, deleteProduct, toggleFeatured }}>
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
