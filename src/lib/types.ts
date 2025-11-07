

export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'Sneakers' | 'Shirts' | 'Accessories' | 'Data';
  imageUrl: string;
  imageHint: string;
  inventory: number;
  featured: boolean;
  reviews?: Review[];
};

export type Review = {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
  avatarUrl: string;
};

export type DataBundle = {
  id: string;
  provider: 'MTN' | 'Telecel' | 'AirtelTigo';
  packageName: string;
  price: number;
  dataAmount: string;
  validityPeriod: string;
};

export type CartItem = {
  product: Product;
  quantity: number;
};

export type Order = {
  id: string;
  order: string;
  customer: string;
  userId: string;
  email: string;
  phone: string;
  date: string;
  status: 'Pending' | 'Shipped' | 'Delivered' | 'Cancelled';
  total: number;
  items: number;
  products: { id: string; name: string; quantity: number }[];
  type?: 'Product' | 'Bundle';
};

export type Transaction = {
  id: string;
  userId: string;
  type: 'Purchase' | 'Deposit' | 'Data Bundle Purchase';
  description: string;
  amount: number;
  date: string;
};

export type Coupon = {
  id: string;
  code: string;
  discountType: 'fixed' | 'percentage';
  discountAmount: number;
  description: string;
};

export type Customer = {
  id: string;
  name: string;
  email: string;
  phone: string;
  signupDate: string;
}

export type UserProfile = {
    id: string;
    fullName: string;
    email: string;
    phone?: string;
    avatarUrl?: string;
}

export type Wallet = {
    balance: number;
    currency: string;
    userId: string;
};
