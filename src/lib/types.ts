export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'Sneakers' | 'Shirts' | 'Accessories' | 'Data';
  imageUrl: string;
  imageHint: string;
  stock: number;
};

export type DataBundle = {
  id: string;
  provider: 'MTN' | 'Telecel' | 'AirtelTigo';
  packageName: string;
  price: number;
  data: string;
  validity: string;
};

export type CartItem = {
  product: Product;
  quantity: number;
};

export type Order = {
  id: string;
  userId: string;
  items: CartItem[];
  total: number;
  status: 'Pending' | 'Paid' | 'Shipped' | 'Delivered' | 'Cancelled';
  createdAt: Date;
};
