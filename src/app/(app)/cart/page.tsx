
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { CreditCard, Minus, Plus, Trash2, Wallet } from 'lucide-react';
import { useCart } from '@/context/cart-context';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

export default function CartPage() {
  const { cartItems, updateQuantity, removeFromCart, walletBalance, isWalletLoading, payWithWallet, clearCart } = useCart();
  const { toast } = useToast();
  const router = useRouter();

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const shipping = subtotal > 0 ? 10.00 : 0;
  const taxes = subtotal * 0.08;
  const total = subtotal + shipping + taxes;

  const handlePayment = () => {
    if (total > walletBalance) {
      toast({
        variant: "destructive",
        title: "Insufficient Funds",
        description: "Please deposit more funds to your wallet to complete this purchase.",
      });
    } else {
      payWithWallet(total, cartItems);
      clearCart();
      toast({
        title: "Payment Successful!",
        description: `GH₵${total.toFixed(2)} has been deducted from your wallet. Your order is confirmed.`,
      });
      router.push('/account/orders');
    }
  };


  return (
    <div className="container mx-auto max-w-6xl py-12 px-4">
      <div className="text-center mb-12 animate-in fade-in slide-in-from-top-10 duration-500">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter">Your Shopping Cart</h1>
        <p className="mt-3 text-lg text-foreground/60">
          Review your items and proceed to checkout.
        </p>
      </div>

      {cartItems.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6 animate-in fade-in slide-in-from-left-10 duration-500">
            {cartItems.map((item, i) => (
              <Card key={item.product.id} className="glass-card flex items-center p-4" style={{ animationDelay: `${i * 100}ms`}}>
                <Image
                  src={item.product.imageUrl}
                  alt={item.product.name}
                  width={100}
                  height={100}
                  className="rounded-lg object-cover aspect-square"
                />
                <div className="flex-1 ml-4">
                  <Link href={`/products/${item.product.id}`} className="font-semibold hover:text-primary transition-colors">{item.product.name}</Link>
                  <p className="text-sm text-muted-foreground">GH₵{item.product.price.toFixed(2)}</p>
                  <div className="flex items-center mt-2">
                    <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => updateQuantity(item.product.id, item.quantity - 1)}>
                      <Minus className="h-4 w-4" />
                    </Button>
                    <Input type="number" value={item.quantity} readOnly className="w-16 h-8 text-center mx-2" />
                    <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => updateQuantity(item.product.id, item.quantity + 1)}>
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-lg">GH₵{(item.product.price * item.quantity).toFixed(2)}</p>
                  <Button variant="ghost" size="icon" className="mt-2 text-muted-foreground hover:text-destructive" onClick={() => removeFromCart(item.product.id)}>
                    <Trash2 className="h-5 w-5" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1 animate-in fade-in slide-in-from-right-10 duration-500">
            <Card className="glass-card sticky top-24">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-medium">GH₵{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="font-medium">GH₵{shipping.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Taxes (8%)</span>
                  <span>GH₵{taxes.toFixed(2)}</span>
                </div>
                <Separator />
                <div className="flex justify-between text-xl font-bold">
                  <span>Total</span>
                  <span>GH₵{total.toFixed(2)}</span>
                </div>
                <Separator />
                 <div className="flex justify-between text-lg font-semibold text-primary">
                  <span>Wallet Balance</span>
                   {isWalletLoading ? (
                    <span>Loading...</span>
                   ) : (
                    <span>GH₵{walletBalance.toFixed(2)}</span>
                   )}
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full" size="lg" onClick={handlePayment} disabled={total === 0 || isWalletLoading}>
                  <Wallet className="mr-2 h-5 w-5" />
                  Pay with Wallet
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      ) : (
         <div className="text-center py-20 animate-in fade-in zoom-in-95 duration-500">
            <h2 className="text-2xl font-semibold mb-2">Your cart is empty</h2>
            <p className="text-muted-foreground mb-6">Looks like you haven't added anything to your cart yet.</p>
            <Button asChild>
              <Link href="/products">Start Shopping</Link>
            </Button>
        </div>
      )}
    </div>
  );
}
