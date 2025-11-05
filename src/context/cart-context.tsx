
'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { Product, Order, Transaction, DataBundle, Review, Coupon, Customer } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { mockAdminOrders as initialOrders, mockProducts as initialProducts, mockDataBundles as initialDataBundles, mockCustomers as initialCustomers } from '@/lib/data';

// Mock current user
const MOCK_USER_ID = "akwasi.owusu@example.com";
const MOCK_USER_PHONE = "+233 24 123 4567";

const initialTransactions: Transaction[] = [
  { id: 'txn1', type: 'Purchase' as const, description: 'Order ORD-2024-78921', amount: -165.00, date: '2024-07-15' },
  { id: 'txn2', type: 'Deposit' as const, description: 'Paystack Deposit', amount: 200.00, date: '2024-07-14' },
  { id: 'txn3', type: 'Purchase' as const, description: 'Order ORD-2024-78905', amount: -45.00, date: '2024-07-10' },
  { id: 'txn4', type: 'Purchase' as const, description: 'Order ORD-2024-78853', amount: -310.00, date: '2024-06-28' },
  { id: 'txn5', type: 'Deposit' as const, description: 'Paystack Deposit', amount: 500.00, date: '2024-06-27' },
];

const initialCoupons: Coupon[] = [
    { id: 'coupon1', code: 'SUMMER10', type: 'fixed', value: 10, description: 'GH₵10 off your order' },
    { id: 'coupon2', code: 'SAVE20', type: 'percentage', value: 20, description: '20% off your next purchase' },
];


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
  deleteOrder: (orderId: string) => void;
  getOrdersForCurrentUser: () => Order[];
  products: Product[];
  addProduct: (product: Omit<Product, 'id' | 'featured' | 'reviews'>) => void;
  updateProduct: (productId: string, updatedProduct: Product) => void;
  deleteProduct: (productId: string) => void;
  toggleFeatured: (productId: string) => void;
  addReview: (productId: string, review: Omit<Review, 'id' | 'date' | 'avatarUrl'>) => void;
  transactions: Transaction[];
  addTransaction: (transaction: Omit<Transaction, 'id' | 'date'>) => void;
  deleteTransaction: (transactionId: string) => void;
  purchaseDataBundle: (bundle: DataBundle) => void;
  coupons: Coupon[];
  addCoupon: (coupon: Omit<Coupon, 'id'>) => void;
  deleteCoupon: (couponId: string) => void;
  dataBundles: DataBundle[];
  addBundle: (bundle: Omit<DataBundle, 'id'>) => void;
  updateBundle: (bundleId: string, updatedBundle: DataBundle) => void;
  deleteBundle: (bundleId: string) => void;
  customers: Customer[];
  deleteCustomer: (customerId: string) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);


export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [walletBalance, setWalletBalance] = useState<number>(250.75);
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions);
  const [coupons, setCoupons] = useState<Coupon[]>(initialCoupons);
  const [dataBundles, setDataBundles] = useState<DataBundle[]>(initialDataBundles);
  const [customers, setCustomers] = useState<Customer[]>(initialCustomers);


  const { toast } = useToast();

  useEffect(() => {
    try {
      const storedCart = localStorage.getItem('cart');
      if (storedCart) setCartItems(JSON.parse(storedCart));

      const storedWallet = localStorage.getItem('walletBalance');
      if (storedWallet) setWalletBalance(JSON.parse(storedWallet));

      const storedOrders = localStorage.getItem('orders');
      if (storedOrders) setOrders(JSON.parse(storedOrders));
      
      const storedProducts = localStorage.getItem('products');
      if (storedProducts) setProducts(JSON.parse(storedProducts));

      const storedTransactions = localStorage.getItem('transactions');
      if (storedTransactions) setTransactions(JSON.parse(storedTransactions));
      
      const storedCoupons = localStorage.getItem('coupons');
      if (storedCoupons) setCoupons(JSON.parse(storedCoupons));

      const storedBundles = localStorage.getItem('dataBundles');
      if (storedBundles) setDataBundles(JSON.parse(storedBundles));
      
      const storedCustomers = localStorage.getItem('customers');
      if (storedCustomers) setCustomers(JSON.parse(storedCustomers));


    } catch (error) {
      console.error("Failed to parse from localStorage", error);
    }
  }, []);

  useEffect(() => { localStorage.setItem('cart', JSON.stringify(cartItems));}, [cartItems]);
  useEffect(() => { localStorage.setItem('walletBalance', JSON.stringify(walletBalance)); }, [walletBalance]);
  useEffect(() => { localStorage.setItem('orders', JSON.stringify(orders)); }, [orders]);
  useEffect(() => { localStorage.setItem('products', JSON.stringify(products)); }, [products]);
  useEffect(() => { localStorage.setItem('transactions', JSON.stringify(transactions)); }, [transactions]);
  useEffect(() => { localStorage.setItem('coupons', JSON.stringify(coupons)); }, [coupons]);
  useEffect(() => { localStorage.setItem('dataBundles', JSON.stringify(dataBundles)); }, [dataBundles]);
  useEffect(() => { localStorage.setItem('customers', JSON.stringify(customers)); }, [customers]);


  const addBundle = (bundle: Omit<DataBundle, 'id'>) => {
    const newBundle = { ...bundle, id: `bundle-${Date.now()}` };
    setDataBundles(prev => [newBundle, ...prev]);
  };

  const updateBundle = (bundleId: string, updatedBundle: DataBundle) => {
    setDataBundles(prev => prev.map(b => b.id === bundleId ? updatedBundle : b));
  };
  
  const deleteBundle = (bundleId: string) => {
    setDataBundles(prev => prev.filter(b => b.id !== bundleId));
    toast({
        title: 'Bundle Deleted',
        description: 'The data bundle has been deleted.',
        variant: 'destructive'
    })
  };


  const addCoupon = (coupon: Omit<Coupon, 'id'>) => {
    const newCoupon = { ...coupon, id: `coupon-${Date.now()}` };
    setCoupons(prev => [newCoupon, ...prev]);
  };

  const deleteCoupon = (couponId: string) => {
    setCoupons(prev => prev.filter(c => c.id !== couponId));
  };


  const addProduct = (product: Omit<Product, 'id'|'featured'|'reviews'>) => {
    const newProduct: Product = { 
        ...product,
        id: `prod-${Date.now()}`,
        featured: false,
        reviews: [],
     };
    setProducts(prevProducts => [newProduct, ...prevProducts]);
  };

  const updateProduct = (productId: string, updatedProduct: Product) => {
    setProducts(prevProducts => prevProducts.map(p => p.id === productId ? updatedProduct : p));
  };

  const deleteProduct = (productId: string) => {
    setProducts(prevProducts => prevProducts.filter(p => p.id !== productId));
  };
  
  const deleteCustomer = (customerId: string) => {
      setCustomers(prev => prev.filter(c => c.id !== customerId));
  }
  
  const toggleFeatured = (productId: string) => {
    setProducts(prevProducts =>
      prevProducts.map(p =>
        p.id === productId ? { ...p, featured: !p.featured } : p
      )
    );
  };
  
  const addReview = (productId: string, review: Omit<Review, 'id' | 'date' | 'avatarUrl'>) => {
    const newReview: Review = {
      ...review,
      id: `review-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      avatarUrl: `https://i.pravatar.cc/150?u=${review.author.replace(/\s/g, '-')}`
    };

    setProducts(prevProducts =>
      prevProducts.map(p => {
        if (p.id === productId) {
          const updatedReviews = [newReview, ...(p.reviews || [])];
          return { ...p, reviews: updatedReviews };
        }
        return p;
      })
    );
     toast({
        title: "Review Submitted",
        description: "Thank you for your feedback!",
    });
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

  const addTransaction = (transaction: Omit<Transaction, 'id' | 'date'>) => {
    const newTransaction = {
      ...transaction,
      id: `txn-${Date.now()}`,
      date: new Date().toISOString().split('T')[0]
    };
    setTransactions(prev => [newTransaction, ...prev]);
  };

  const deleteTransaction = (transactionId: string) => {
    setTransactions(prev => prev.filter(tx => tx.id !== transactionId));
  };

  const depositFunds = (amount: number) => {
    setWalletBalance(prevBalance => prevBalance + amount);
    addTransaction({
      type: 'Deposit',
      description: 'Paystack Deposit',
      amount: amount,
    });
  };

  const payWithWallet = (amount: number, cartItems: CartItem[]) => {
    setWalletBalance(prevBalance => prevBalance - amount);
    
    // Create new order
    const newOrder: Order = {
      order: `ORD-${Date.now().toString().slice(-6)}`,
      customer: "Akwasi Owusu",
      email: MOCK_USER_ID,
      phone: MOCK_USER_PHONE,
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
      status: "Pending",
      total: amount,
      items: cartItems.reduce((sum, item) => sum + item.quantity, 0),
      products: cartItems.map(item => ({ name: item.product.name, quantity: item.quantity })),
      type: 'Product',
    };
    setOrders(prevOrders => [newOrder, ...prevOrders]);

    addTransaction({
        type: 'Purchase',
        description: `Order ${newOrder.order}`,
        amount: -amount,
    });
  };

  const purchaseDataBundle = (bundle: DataBundle) => {
    if (bundle.price > walletBalance) {
      toast({
        variant: 'destructive',
        title: 'Insufficient Funds',
        description: `You need GH₵${bundle.price.toFixed(2)} but you only have GH₵${walletBalance.toFixed(2)}.`,
      });
      return;
    }
    
    setWalletBalance(prevBalance => prevBalance - bundle.price);

    const newOrder: Order = {
      order: `ORD-BUNDLE-${Date.now().toString().slice(-6)}`,
      customer: "Akwasi Owusu",
      email: MOCK_USER_ID,
      phone: MOCK_USER_PHONE,
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
      status: "Delivered", // Instant delivery for bundles
      total: bundle.price,
      items: 1,
      products: [{ name: bundle.packageName, quantity: 1 }],
      type: 'Bundle',
    };
    setOrders(prevOrders => [newOrder, ...prevOrders]);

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

  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders(prevOrders => 
        prevOrders.map(o => o.order === orderId ? {...o, status} : o)
    );
  };
  
  const deleteOrder = (orderId: string) => {
    setOrders(prevOrders => prevOrders.filter(o => o.order !== orderId));
  };

  const getOrdersForCurrentUser = () => {
    return orders.filter(o => o.email === MOCK_USER_ID);
  }

  const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateQuantity, clearCart, cartCount, walletBalance, depositFunds, payWithWallet, orders, updateOrderStatus, deleteOrder, getOrdersForCurrentUser, products, addProduct, updateProduct, deleteProduct, toggleFeatured, addReview, transactions, addTransaction, deleteTransaction, purchaseDataBundle, coupons, addCoupon, deleteCoupon, dataBundles, addBundle, updateBundle, deleteBundle, customers, deleteCustomer }}>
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
