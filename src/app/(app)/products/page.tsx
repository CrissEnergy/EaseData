import { ProductCard } from '@/components/product-card';
import { mockProducts } from '@/lib/data';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Search } from 'lucide-react';

export default function ProductsPage() {
  return (
    <div className="container mx-auto max-w-7xl py-12 px-4">
      <div className="text-center mb-12 animate-in fade-in slide-in-from-top-10 duration-500">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter">Our Collection</h1>
        <p className="mt-3 text-lg text-foreground/60 max-w-2xl mx-auto">
          Explore a curated selection of apparel, accessories, and more.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mb-8 animate-in fade-in slide-in-from-top-12 duration-500">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input placeholder="Search products..." className="pl-10" />
        </div>
        <div className="flex gap-4">
          <Select>
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder="Filter by category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="sneakers">Sneakers</SelectItem>
              <SelectItem value="shirts">Shirts</SelectItem>
              <SelectItem value="accessories">Accessories</SelectItem>
            </SelectContent>
          </Select>
          <Select>
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="featured">Featured</SelectItem>
              <SelectItem value="price-asc">Price: Low to High</SelectItem>
              <SelectItem value="price-desc">Price: High to Low</SelectItem>
              <SelectItem value="newest">Newest</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {mockProducts.map((product, i) => (
          <div key={product.id} className="animate-in fade-in slide-in-from-bottom-10" style={{ animationDelay: `${i * 50}ms`, animationFillMode: 'backwards' }}>
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </div>
  );
}
