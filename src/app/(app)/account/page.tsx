
'use client';

import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DollarSign, Gift, Edit, ChevronRight } from "lucide-react";
import { useCart } from '@/context/cart-context';
import { useCollection, useFirestore, useMemoFirebase, useUser } from '@/firebase';
import type { Coupon } from '@/lib/types';
import { collection } from 'firebase/firestore';

export default function AccountPage() {
  const { walletBalance, isWalletLoading } = useCart();
  const { user } = useUser();
  const firestore = useFirestore();

  const couponsCollection = useMemoFirebase(() => firestore ? collection(firestore, 'coupons') : null, [firestore]);
  const { data: coupons, isLoading } = useCollection<Coupon>(couponsCollection);
  
  return (
    <div className="container mx-auto max-w-5xl py-12 px-4">
      <div className="flex items-center gap-6 mb-12 animate-in fade-in slide-in-from-top-10 duration-500">
        <Avatar className="h-24 w-24">
          <AvatarImage src={user?.photoURL || `https://i.pravatar.cc/150?u=${user?.uid}`} alt={user?.displayName || 'User'} data-ai-hint="user avatar" />
          <AvatarFallback className="text-3xl">{user?.displayName?.charAt(0)}</AvatarFallback>
        </Avatar>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{user?.displayName}</h1>
          <p className="text-muted-foreground">{user?.email}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left Column - Wallet & Coupons */}
        <div className="md:col-span-1 space-y-8 animate-in fade-in slide-in-from-left-10 duration-500">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-primary" />
                <span>My Wallet</span>
              </CardTitle>
              <CardDescription>Your available balance</CardDescription>
            </CardHeader>
            <CardContent>
              {isWalletLoading ? (
                 <p className="text-4xl font-bold tracking-tighter">Loading...</p>
              ) : (
                <p className="text-4xl font-bold tracking-tighter">GH₵{walletBalance.toFixed(2)}</p>
              )}
                <Button asChild className="w-full mt-4">
                  <Link href="/account/wallet">
                    Manage Wallet <ChevronRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
            </CardContent>
          </Card>
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Gift className="h-5 w-5 text-primary" />
                <span>Coupons</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
               <p className="text-muted-foreground text-sm">You have {isLoading ? '...' : (coupons?.length || 0)} active coupons.</p>
               <Button asChild variant="outline" className="w-full mt-3">
                <Link href="/account/coupons">
                  View Coupons
                </Link>
               </Button>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Profile & Settings */}
        <div className="md:col-span-2 animate-in fade-in slide-in-from-right-10 duration-500">
          <Card className="glass-card">
            <CardHeader className="flex flex-row items-start justify-between">
              <div>
                <CardTitle>Profile Information</CardTitle>
                <CardDescription>Update your personal details here.</CardDescription>
              </div>
              <Button variant="ghost" size="icon"><Edit className="h-5 w-5" /></Button>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" defaultValue={user?.displayName || ''} />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" type="email" defaultValue={user?.email || ''} disabled />
                </div>
              </div>
              <div className="space-y-1">
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" type="tel" placeholder="+233 12 345 6789" defaultValue={user?.phoneNumber || ''} />
              </div>
              <Button>Save Changes</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
