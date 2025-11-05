
import type { Product, DataBundle, Order, Review, Customer } from './types';
import { PlaceHolderImages } from './placeholder-images';

const getImage = (id: string) => {
  const img = PlaceHolderImages.find(p => p.id === id);
  return {
    url: img?.imageUrl || 'https://picsum.photos/seed/placeholder/600/600',
    hint: img?.imageHint || 'placeholder'
  };
};

const mockReviews: Review[] = [
    {
        id: 'review1',
        author: 'Ama Serwaa',
        rating: 4,
        comment: "Absolutely love these! So comfortable and stylish. I get compliments every time I wear them.",
        date: "2024-07-20",
        avatarUrl: 'https://i.pravatar.cc/150?u=ama-serwaa'
    },
    {
        id: 'review2',
        author: 'Kofi Mensah',
        rating: 5,
        comment: "Excellent quality and perfect fit. The material is soft and it looks great. Highly recommended!",
        date: "2024-07-18",
        avatarUrl: 'https://i.pravatar.cc/150?u=kofi-mensah'
    }
];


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
    reviews: mockReviews,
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
    reviews: [mockReviews[1]],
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
    reviews: [],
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
    reviews: [],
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
    reviews: [],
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
    reviews: [],
  },
];

export const mockDataBundles: DataBundle[] = [
    // MTN
    { id: 'm1', provider: 'MTN', packageName: '1GB', data: '1GB', price: 5.5, validity: 'Unlimited' },
    { id: 'm2', provider: 'MTN', packageName: '2GB', data: '2GB', price: 11, validity: 'Unlimited' },
    { id: 'm3', provider: 'MTN', packageName: '3GB', data: '3GB', price: 17, validity: 'Unlimited' },
    { id: 'm4', provider: 'MTN', packageName: '4GB', data: '4GB', price: 22, validity: 'Unlimited' },
    { id: 'm5', provider: 'MTN', packageName: '5GB', data: '5GB', price: 27, validity: 'Unlimited' },
    { id: 'm6', provider: 'MTN', packageName: '6GB', data: '6GB', price: 32, validity: 'Unlimited' },
    { id: 'm7', provider: 'MTN', packageName: '7GB', data: '7GB', price: 36, validity: 'Unlimited' },
    { id: 'm8', provider: 'MTN', packageName: '8GB', data: '8GB', price: 41, validity: 'Unlimited' },
    { id: 'm9', provider: 'MTN', packageName: '9GB', data: '9GB', price: 46, validity: 'Unlimited' },
    { id: 'm10', provider: 'MTN', packageName: '10GB', data: '10GB', price: 50, validity: 'Unlimited' },
    { id: 'm11', provider: 'MTN', packageName: '15GB', data: '15GB', price: 74, validity: 'Unlimited' },
    { id: 'm12', provider: 'MTN', packageName: '20GB', data: '20GB', price: 99, validity: 'Unlimited' },
    { id: 'm13', provider: 'MTN', packageName: '25GB', data: '25GB', price: 120, validity: 'Unlimited' },
    { id: 'm14', provider: 'MTN', packageName: '30GB', data: '30GB', price: 140, validity: 'Unlimited' },
    { id: 'm15', provider: 'MTN', packageName: '40GB', data: '40GB', price: 178, validity: 'Unlimited' },
    { id: 'm16', provider: 'MTN', packageName: '50GB', data: '50GB', price: 245, validity: 'Unlimited' },
    { id: 'm17', provider: 'MTN', packageName: '100GB', data: '100GB', price: 445, validity: 'Unlimited' },
    // AirtelTigo
    { id: 'a1', provider: 'AirtelTigo', packageName: '1GB', data: '1GB', price: 5.00, validity: 'Unlimited' },
    { id: 'a2', provider: 'AirtelTigo', packageName: '2GB', data: '2GB', price: 10.00, validity: 'Unlimited' },
    { id: 'a3', provider: 'AirtelTigo', packageName: '3GB', data: '3GB', price: 14.5, validity: 'Unlimited' },
    { id: 'a4', provider: 'AirtelTigo', packageName: '4GB', data: '4GB', price: 19.00, validity: 'Unlimited' },
    { id: 'a5', provider: 'AirtelTigo', packageName: '5GB', data: '5GB', price: 24.00, validity: 'Unlimited' },
    { id: 'a6', provider: 'AirtelTigo', packageName: '6GB', data: '6GB', price: 29.00, validity: 'Unlimited' },
    { id: 'a7', provider: 'AirtelTigo', packageName: '10GB', data: '10GB', price: 50.00, validity: 'Unlimited' },
    { id: 'a8', provider: 'AirtelTigo', packageName: '15GB', data: '15GB', price: 70.00, validity: 'Unlimited' },
    { id: 'a9', provider: 'AirtelTigo', packageName: '20GB', data: '20GB', price: 90.00, validity: 'Unlimited' },
    { id: 'a10', provider: 'AirtelTigo', packageName: '25GB', data: '25GB', price: 85.00, validity: 'Unlimited' },
    { id: 'a11', provider: 'AirtelTigo', packageName: '50GB', data: '50GB', price: 160.00, validity: 'Unlimited' },
    { id: 'a12', provider: 'AirtelTigo', packageName: '80GB', data: '80GB', price: 240.00, validity: 'Unlimited' },
    { id: 'a13', provider: 'AirtelTigo', packageName: '100GB', data: '100GB', price: 310.00, validity: 'Unlimited' },
    // Telecel
    { id: 't1', provider: 'Telecel', packageName: '5GB', data: '5GB', price: 25, validity: 'Unlimited' },
    { id: 't2', provider: 'Telecel', packageName: '10GB', data: '10GB', price: 48, validity: 'Unlimited' },
    { id: 't3', provider: 'Telecel', packageName: '15GB', data: '15GB', price: 70, validity: 'Unlimited' },
    { id: 't4', provider: 'Telecel', packageName: '20GB', data: '20GB', price: 90, validity: 'Unlimited' },
    { id: 't5', provider: 'Telecel', packageName: '30GB', data: '30GB', price: 132, validity: 'Unlimited' },
];

export const mockAdminOrders: Order[] = [
  {
    order: "ORD-2024-78921",
    customer: "Akwasi Owusu",
    email: "akwasi.owusu@example.com",
    phone: "+233 24 123 4567",
    date: "July 15, 2024",
    status: "Shipped",
    total: 165.00,
    items: 2,
    products: [
      { name: "Aether Runners", quantity: 1 },
      { name: "Cosmic Tee", quantity: 1 }
    ],
    type: 'Product',
  },
  {
    order: "ORD-2024-78920",
    customer: "Ama Serwaa",
    email: "ama.serwaa@example.com",
    phone: "+233 55 987 6543",
    date: "July 15, 2024",
    status: "Pending",
    total: 89.99,
    items: 1,
    products: [{ name: "Linen Oxford", quantity: 1 }],
    type: 'Product',
  },
  {
    order: "ORD-2024-78919",
    customer: "Yaw Boateng",
    email: "yaw.boateng@example.com",
    phone: "+233 20 555 1234",
    date: "July 14, 2024",
    status: "Delivered",
    total: 350.00,
    items: 3,
    products: [{ name: "Chrono Watch", quantity: 1 }, { name: "Artisan Belt", quantity: 2}],
    type: 'Product',
  },
  {
    order: "ORD-2024-78918",
    customer: "Esi Amponsah",
    email: "esi.amponsah@example.com",
    phone: "+233 50 111 2222",
    date: "July 14, 2024",
    status: "Delivered",
    total: 45.50,
    items: 1,
    products: [{ name: "Cosmic Tee", quantity: 1 }],
    type: 'Product',
  },
  {
    order: "ORD-2024-78917",
    customer: "Kwame Nkrumah",
    email: "kwame.nkrumah@example.com",
    phone: "+233 26 333 4444",
    date: "July 13, 2024",
    status: "Cancelled",
    total: 120.00,
    items: 1,
    products: [{ name: "Aether Runners", quantity: 1 }],
    type: 'Product',
  },
];

export const mockCustomers: Customer[] = [
  { id: 'cust1', name: 'Akwasi Owusu', email: 'akwasi.owusu@example.com', phone: '+233 24 123 4567', signupDate: '2024-01-15' },
  { id: 'cust2', name: 'Ama Serwaa', email: 'ama.serwaa@example.com', phone: '+233 55 987 6543', signupDate: '2024-02-20' },
  { id: 'cust3', name: 'Yaw Boateng', email: 'yaw.boateng@example.com', phone: '+233 20 555 1234', signupDate: '2024-03-10' },
  { id: 'cust4', name: 'Esi Amponsah', email: 'esi.amponsah@example.com', phone: '+233 50 111 2222', signupDate: '2024-04-05' },
  { id: 'cust5', name: 'Kwame Nkrumah', email: 'kwame.nkrumah@example.com', phone: '+233 26 333 4444', signupDate: '2024-05-21' },
];
