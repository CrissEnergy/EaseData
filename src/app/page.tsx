
'use client';

import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, Box, CheckCircle, Smartphone } from 'lucide-react';
import { ProductCard } from '@/components/product-card';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, where } from 'firebase/firestore';
import type { Product } from '@/lib/types';
import { CartProvider } from '@/context/cart-context';

function HomePageContent() {
  const firestore = useFirestore();
  const featuredQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    const productsCollection = collection(firestore, 'products');
    return query(productsCollection, where('featured', '==', true));
  }, [firestore]);
  const { data: featuredProducts } = useCollection<Product>(featuredQuery);


  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-24 md:py-32 lg:py-40 text-center text-white overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-royal-indigo via-purple-800 to-warm-coral z-0"></div>
          <div className="absolute inset-0 bg-black/30 z-0"></div>

          <div className="container relative z-10 mx-auto max-w-4xl animate-in fade-in slide-in-from-bottom-12 duration-500">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tighter !leading-tight">
              Seamless Shopping, <br />
              Delivered with Ease.
            </h1>
            <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-white/80">
              Discover exclusive mini-import goods and top up your mobile data instantly. All in one place.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Button size="lg" asChild className="bg-white text-primary hover:bg-white/90">
                <Link href="/products">
                  Shop Now <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="border-white/50 text-white hover:bg-white/10 hover:text-white">
                <Link href="/bundles">Buy Data</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-20 md:py-24 bg-background">
          <div className="container mx-auto max-w-7xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tighter">Featured Products</h2>
              <p className="mt-3 text-lg text-foreground/60 max-w-2xl mx-auto">
                Handpicked just for you. Explore our latest arrivals.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProducts?.map((product, i) => (
                <div key={product.id} className="animate-in fade-in slide-in-from-bottom-10" style={{ animationDelay: `${i * 100}ms` }}>
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          </div>
        </section>
        
        {/* Why Choose Us Section */}
        <section className="py-20 md:py-24 bg-secondary/30">
          <div className="container mx-auto max-w-7xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tighter">Why EasePlug?</h2>
              <p className="mt-3 text-lg text-foreground/60 max-w-2xl mx-auto">
                We're more than just a store. We are your partner in convenience.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div className="glass-card p-8 animate-in fade-in zoom-in-95 duration-500">
                <div className="inline-block p-4 bg-primary/10 rounded-full mb-4">
                  <Box className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Curated Imports</h3>
                <p className="mt-2 text-foreground/60">
                  Access a unique collection of high-quality goods sourced globally, without the hassle.
                </p>
              </div>
              <div className="glass-card p-8 animate-in fade-in zoom-in-95 duration-500 delay-150">
                 <div className="inline-block p-4 bg-primary/10 rounded-full mb-4">
                  <Smartphone className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Instant Data Top-ups</h3>
                <p className="mt-2 text-foreground/60">
                  Never run out of data again. Get instant mobile internet bundles for major networks.
                </p>
              </div>
              <div className="glass-card p-8 animate-in fade-in zoom-in-95 duration-500 delay-300">
                 <div className="inline-block p-4 bg-primary/10 rounded-full mb-4">
                  <CheckCircle className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Secure & Simple</h3>
                <p className="mt-2 text-foreground/60">
                  Pay securely with your wallet or Paystack. A smooth and safe checkout every time.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}


export default function Home() {
  return (
    <CartProvider>
      <HomePageContent />
    </CartProvider>
  )
}
