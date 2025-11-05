import type { Product, DataBundle, Order } from './types';
import { PlaceHolderImages } from './placeholder-images';

const getImage = (id: string) => {
  const img = PlaceHolderImages.find(p => p.id === id);
  return {
    url: img?.imageUrl || 'https://picsum.photos/seed/placeholder/600/600',
    hint: img?.imageHint || 'placeholder'
  };
};

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Aether Runners',
    description: 'Ultra-lightweight sneakers for the modern urban explorer. Perfect for all-day comfort and style.',
    price: 120.00,
    category: 'Sneakers',
    imageUrl: getImage('sneaker-1').url,
    imageHint: getImage('sneaker-1').hint,
    stock: 50,
    featured: true,
  },
  {
    id: '2',
    name: 'Cosmic Tee',
    description: 'A premium cotton t-shirt with a subtle galaxy print. Soft, breathable, and out of this world.',
    price: 45.00,
    category: 'Shirts',
    imageUrl: getImage('shirt-1').url,
    imageHint: getImage('shirt-1').hint,
    stock: 120,
    featured: true,
  },
  {
    id: '3',
    name: 'Chrono Watch',
    description: 'A minimalist watch featuring a gold-accented face and a genuine leather strap. Timeless elegance.',
    price: 250.00,
    category: 'Accessories',
    imageUrl: getImage('accessory-1').url,
    imageHint: getImage('accessory-1').hint,
    stock: 30,
    featured: true,
  },
  {
    id: '4',
    name: 'Velocity Striders',
    description: 'High-performance running shoes designed for speed and stability. Break your personal records.',
    price: 150.00,
    category: 'Sneakers',
    imageUrl: getImage('sneaker-2').url,
    imageHint: getImage('sneaker-2').hint,
    stock: 75,
    featured: false,
  },
  {
    id: '5',
    name: 'Linen Oxford',
    description: 'A classic Oxford shirt made from a breathable linen blend. Perfect for warm weather.',
    price: 75.00,
    category: 'Shirts',
    imageUrl: getImage('shirt-2').url,
    imageHint: getImage('shirt-2').hint,
    stock: 80,
    featured: false,
  },
  {
    id: '6',
    name: 'Artisan Belt',
    description: 'A hand-crafted leather belt with a solid brass buckle. Built to last a lifetime.',
    price: 60.00,
    category: 'Accessories',
    imageUrl: getImage('accessory-2').url,
    imageHint: getImage('accessory-2').hint,
    stock: 60,
    featured: false,
  },
];

export const mockDataBundles: DataBundle[] = [
    { id: 'm1', provider: 'MTN', packageName: 'Daily 1GB', price: 5.00, data: '1GB', validity: '24 hours' },
    { id: 'm2', provider: 'MTN', packageName: 'Weekly 5GB', price: 20.00, data: '5GB', validity: '7 days' },
    { id: 't1', provider: 'Telecel', packageName: 'Daily 1.5GB', price: 5.00, data: '1.5GB', validity: '24 hours' },
    { id: 't2', provider: 'Telecel', packageName: 'Monthly 10GB', price: 50.00, data: '10GB', validity: '30 days' },
    { id: 'a1', provider: 'AirtelTigo', packageName: 'Midnight 2GB', price: 3.00, data: '2GB', validity: '6 hours' },
    { id: 'a2', provider: 'AirtelTigo', packageName: 'Weekly 7GB', price: 25.00, data: '7GB', validity: '7 days' },
];

export const mockAdminOrders: Order[] = [
  {
    order: "ORD-2024-78921",
    customer: "Alex Doe",
    email: "alex.doe@example.com",
    date: "July 15, 2024",
    status: "Shipped",
    total: 165.00,
    items: 2,
  },
  {
    order: "ORD-2024-78920",
    customer: "Jane Smith",
    email: "jane.smith@example.com",
    date: "July 15, 2024",
    status: "Pending",
    total: 89.99,
  },
  {
    order: "ORD-2024-78919",
    customer: "John Appleseed",
    email: "john.appleseed@example.com",
    date: "July 14, 2024",
    status: "Delivered",
    total: 350.00,
    items: 3,
  },
  {
    order: "ORD-2024-78918",
    customer: "Sarah Lee",
    email: "sarah.lee@example.com",
    date: "July 14, 2024",
    status: "Delivered",
    total: 45.50,
    items: 1,
  },
  {
    order: "ORD-2024-78917",
    customer: "Mike Chan",
    email: "mike.chan@example.com",
    date: "July 13, 2024",
    status: "Cancelled",
    total: 120.00,
    items: 1,
  },
];
