

'use client';

import { useState } from 'react';
import Image from 'next/image';
import { notFound, useParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Star, ShoppingCart, Minus, Plus } from 'lucide-react';
import { ProductCard } from '@/components/product-card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { useCart } from '@/context/cart-context';
import { BackButton } from '@/components/back-button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import type { Review, Product } from '@/lib/types';
import { useDoc, useCollection, useFirestore, useMemoFirebase, updateDocumentNonBlocking } from '@/firebase';
import { collection, doc, query, where, serverTimestamp } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';


const StarRating = ({ rating, setRating, interactive = false }: { rating: number; setRating?: (rating: number) => void; interactive?: boolean; }) => {
    return (
        <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
                <Star
                    key={star}
                    className={`w-5 h-5 ${rating >= star ? 'text-yellow-400 fill-yellow-400' : 'text-muted-foreground/50'} ${interactive ? 'cursor-pointer' : ''}`}
                    onClick={() => interactive && setRating?.(star)}
                />
            ))}
        </div>
    );
};


export default function ProductDetailPage() {
  const [quantity, setQuantity] = useState(1);
  const params = useParams();
  const { addToCart } = useCart();
  const firestore = useFirestore();
  const { toast } = useToast();
  
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewerName, setReviewerName] = useState('');
  
  const productId = typeof params.id === 'string' ? params.id : '';
  const productDocRef = useMemoFirebase(() => firestore ? doc(firestore, 'products', productId) : null, [firestore, productId]);
  const { data: product, isLoading } = useDoc<Product>(productDocRef);

  const relatedQuery = useMemoFirebase(() => {
    if (!firestore || !product) return null;
    const productsCollection = collection(firestore, 'products');
    return query(productsCollection, where('category', '==', product.category), where('__name__', '!=', productId));
  }, [firestore, product, productId]);

  const { data: relatedProductsData } = useCollection<Product>(relatedQuery);
  const relatedProducts = relatedProductsData?.slice(0, 3) || [];


  if (isLoading) {
    return <div className="container mx-auto max-w-6xl py-12 px-4 text-center">Loading...</div>;
  }

  if (!product) {
    notFound();
  }
  
  const averageRating = product.reviews && product.reviews.length > 0
    ? product.reviews.reduce((acc, review) => acc + review.rating, 0) / product.reviews.length
    : 0;


  const updateQuantity = (newQuantity: number) => {
    if (product && newQuantity >= 1 && newQuantity <= product.inventory) {
      setQuantity(newQuantity);
    }
  };

  const handleAddToCart = () => {
    if (product) {
      addToCart(product, quantity);
    }
  };
  
  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (product && productDocRef && reviewerName && reviewComment) {
        const newReview: Review = {
            id: `review-${Date.now()}`,
            author: reviewerName,
            rating: reviewRating,
            comment: reviewComment,
            date: new Date().toISOString(),
            avatarUrl: `https://i.pravatar.cc/150?u=${reviewerName}`
        };

        const updatedReviews = [...(product.reviews || []), newReview];
        updateDocumentNonBlocking(productDocRef, { reviews: updatedReviews });
        
        toast({
            title: "Review Submitted!",
            description: "Thank you for your feedback. Your review has been successfully submitted.",
        });

        setReviewerName('');
        setReviewComment('');
        setReviewRating(5);
    }
  }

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
            <StarRating rating={averageRating} />
            <span className="text-sm text-muted-foreground">({product.reviews?.length || 0} reviews)</span>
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
            <Button size="lg" className="w-full sm:w-auto flex-1" onClick={handleAddToCart} disabled={product.inventory === 0}>
              <ShoppingCart className="mr-2 h-5 w-5" />
              {product.inventory > 0 ? 'Add to Cart' : 'Out of Stock'}
            </Button>
          </div>
           <p className="text-sm text-muted-foreground mt-4">{product.inventory > 0 ? `In Stock: ${product.inventory} available` : "Out of Stock"}</p>
        </div>
      </div>
      
       {/* Reviews Section */}
      <div className="mt-24">
        <h2 className="text-3xl font-bold tracking-tighter mb-8 text-center">Customer Reviews</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
                {product.reviews && product.reviews.length > 0 ? (
                    product.reviews.map((review: Review) => (
                        <Card key={review.id} className="glass-card">
                            <CardContent className="p-6">
                                <div className="flex items-start gap-4">
                                    <Avatar>
                                        <AvatarImage src={review.avatarUrl} alt={review.author} />
                                        <AvatarFallback>{review.author.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <div className="flex-1">
                                        <div className="flex justify-between items-center">
                                            <h3 className="font-semibold">{review.author}</h3>
                                            <span className="text-xs text-muted-foreground">{new Date(review.date).toLocaleDateString()}</span>
                                        </div>
                                        <StarRating rating={review.rating} />
                                        <p className="mt-2 text-foreground/80">{review.comment}</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))
                ) : (
                    <Card className="glass-card lg:col-span-2 flex items-center justify-center h-48">
                        <p className="text-muted-foreground text-center">No reviews yet. Be the first to write one!</p>
                    </Card>
                )}
            </div>
            <div className="lg:col-span-1">
                <Card className="glass-card sticky top-24">
                    <CardHeader>
                        <CardTitle>Write a Review</CardTitle>
                        <CardDescription>Share your thoughts about this product with other customers.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleReviewSubmit} className="space-y-4">
                             <div className="space-y-2">
                                <Label htmlFor="reviewerName">Your Name</Label>
                                <Input id="reviewerName" placeholder="e.g. Akwasi Owusu" value={reviewerName} onChange={(e) => setReviewerName(e.target.value)} required />
                            </div>
                            <div className="space-y-2">
                                <Label>Your Rating</Label>
                                <StarRating rating={reviewRating} setRating={setReviewRating} interactive />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="reviewComment">Your Comment</Label>
                                <Textarea id="reviewComment" placeholder="What did you like or dislike about the product?" value={reviewComment} onChange={(e) => setReviewComment(e.target.value)} required />
                            </div>
                            <Button type="submit" className="w-full">Submit Review</Button>
                        </form>
                    </CardContent>
                </Card>
            </div>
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
