'use client';

import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/lib/types';
import { Button } from './ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from './ui/card';
import { ShoppingCart } from 'lucide-react';
import { Badge } from './ui/badge';
import { useCart } from '@/context/cart-context';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <Card className="glass-card group/card overflow-hidden transition-all duration-300 hover:shadow-primary/20 hover:-translate-y-1 flex flex-col h-full">
      <CardHeader className="p-0">
        <Link href={`/products/${product.id}`} className="block relative overflow-hidden">
          <Image
            src={product.imageUrl}
            alt={product.name}
            width={600}
            height={600}
            className="aspect-square object-cover w-full transition-transform duration-500 group-hover/card:scale-105"
            data-ai-hint={product.imageHint}
          />
          <Badge className="absolute top-3 right-3">{product.category}</Badge>
        </Link>
      </CardHeader>
      <CardContent className="p-4 flex-1 flex flex-col">
        <CardTitle className="text-lg leading-tight">
           <Link href={`/products/${product.id}`} className="hover:text-primary transition-colors">{product.name}</Link>
        </CardTitle>
        <p className="text-sm text-foreground/70 mt-1 line-clamp-2 flex-grow">{product.description}</p>
      </CardContent>
      <CardFooter className="p-4 flex justify-between items-center">
        <span className="text-2xl font-bold text-primary">
          GH₵{product.price.toFixed(2)}
        </span>
        <Button size="icon" aria-label="Add to cart" onClick={() => addToCart(product)}>
          <ShoppingCart className="h-5 w-5" />
        </Button>
      </CardFooter>
    </Card>
  );
}
