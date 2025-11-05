'use client';

import { useState } from 'react';
import Image from 'next/image';
import { notFound, useParams } from 'next/navigation';
import { mockProducts } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Star, ShoppingCart, Minus, Plus } from 'lucide-react';
import { ProductCard } from '@/components/product-card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { useCart } from '@/context/cart-context';
import { BackButton } from '@/components/back-button';

export default function ProductDetailPage() {
  const [quantity, setQuantity] = useState(1);
  const params = useParams();
  const { addToCart } = useCart();
  
  const productId = typeof params.id === 'string' ? params.id : '';
  const product = mockProducts.find((p) => p.id === productId);

  if (!product) {
    notFound();
  }

  const relatedProducts = mockProducts.filter(p => p.category === product.category && p.id !== product.id).slice(0, 3);

  const updateQuantity = (newQuantity: number) => {
    if (newQuantity >= 1 && newQuantity <= product.stock) {
      setQuantity(newQuantity);
    }
  };

  const handleAddToCart = () => {
    if (product) {
      addToCart(product, quantity);
    }
  };

  return (
    <div className="container mx-auto max-w-6xl py-12 px-4">
      <BackButton />
      <div className="grid md:grid-cols-2 gap-8 lg:gap-12 animate-in fade-in slide-in-from-bottom-10 duration-500">
        {/* Product Image */}
        <div className="glass-card p-4 rounded-xl overflow-hidden">
          <Image
            src={product.imageUrl}
            alt={product.name}
            width={800}
            height={800}
            className="rounded-lg object-cover w-full aspect-square"
            data-ai-hint={product.imageHint}
          />
        </div>

        {/* Product Details */}
        <div className="flex flex-col justify-center">
          <Badge variant="outline" className="w-fit mb-2">{product.category}</Badge>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tighter">{product.name}</h1>
          
          <div className="flex items-center gap-2 mt-2">
            <div className="flex text-yellow-400">
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current text-muted" />
            </div>
            <span className="text-sm text-muted-foreground">(12 reviews)</span>
          </div>
          
          <p className="mt-4 text-foreground/80 text-lg">{product.description}</p>
          
          <p className="text-4xl md:text-5xl font-bold text-primary my-6">GH₵{product.price.toFixed(2)}</p>

          <Separator />

          <div className="mt-6 flex flex-col sm:flex-row items-center gap-4">
            <div className="flex items-center">
              <Button variant="outline" size="icon" className="h-10 w-10" onClick={() => updateQuantity(quantity - 1)}>
                <Minus className="h-4 w-4" />
              </Button>
              <Input type="number" value={quantity} readOnly className="w-20 h-10 text-center mx-2 text-lg font-bold" />
              <Button variant="outline" size="icon" className="h-10 w-10" onClick={() => updateQuantity(quantity + 1)}>
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            <Button size="lg" className="w-full sm:w-auto flex-1" onClick={handleAddToCart}>
              <ShoppingCart className="mr-2 h-5 w-5" />
              Add to Cart
            </Button>
          </div>
           <p className="text-sm text-muted-foreground mt-4">{product.stock > 0 ? `In Stock: ${product.stock} available` : "Out of Stock"}</p>
        </div>
      </div>
      
      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <div className="mt-24">
            <h2 className="text-3xl font-bold tracking-tighter mb-8 text-center">You Might Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedProducts.map((relatedProduct, i) => (
                <div key={relatedProduct.id} className="animate-in fade-in slide-in-from-bottom-10" style={{ animationDelay: `${i * 100}ms` }}>
                  <ProductCard product={relatedProduct} />
                </div>
              ))}
            </div>
        </div>
      )}

    </div>
  );
}
