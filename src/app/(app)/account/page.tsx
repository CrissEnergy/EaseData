
'use client';

import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DollarSign, Gift, Upload, ChevronRight } from "lucide-react";
import { useCart } from '@/context/cart-context';
import { useCollection, useFirestore, useMemoFirebase, useUser, useDoc, updateDocumentNonBlocking } from '@/firebase';
import type { Coupon, UserProfile } from '@/lib/types';
import { collection, doc } from 'firebase/firestore';
import { useRef, useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

export default function AccountPage() {
  const { walletBalance, isWalletLoading } = useCart();
  const { user } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();

  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const userProfileRef = useMemoFirebase(() => firestore && user ? doc(firestore, 'userProfiles', user.uid) : null, [firestore, user]);
  const { data: userProfile, isLoading: isProfileLoading } = useDoc<UserProfile>(userProfileRef);

  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);

  useEffect(() => {
    if (userProfile) {
      setFullName(userProfile.fullName || '');
      setPhoneNumber(userProfile.phone || '');
      setAvatarPreview(userProfile.avatarUrl || `https://i.pravatar.cc/150?u=${user?.uid}`);
    } else if (user) {
        setFullName(user.displayName || '');
        setPhoneNumber(user.phoneNumber || '');
        setAvatarPreview(user.photoURL || `https://i.pravatar.cc/150?u=${user?.uid}`);
    }
  }, [userProfile, user]);


  const couponsCollection = useMemoFirebase(() => firestore ? collection(firestore, 'coupons') : null, [firestore]);
  const { data: coupons, isLoading: isCouponsLoading } = useCollection<Coupon>(couponsCollection);
  
  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveChanges = () => {
    if (!userProfileRef) return;

    const updatedData: Partial<UserProfile> = {
      fullName,
      phone: phoneNumber,
      // In a real app, you'd upload the image and get a URL.
      // For now, we'll just save the base64 preview or existing URL.
      avatarUrl: avatarPreview || '', 
    };

    updateDocumentNonBlocking(userProfileRef, updatedData);

    toast({
      title: 'Profile Updated',
      description: 'Your profile information has been successfully saved.',
    });
  };

  const getInitials = (name: string) => {
    if (!name) return '';
    return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
  }

  if (isProfileLoading) {
      return <div className="container mx-auto max-w-5xl py-12 px-4">Loading profile...</div>
  }

  return (
    <div className="container mx-auto max-w-5xl py-12 px-4">
      <div className="flex items-center gap-6 mb-12 animate-in fade-in slide-in-from-top-10 duration-500">
        <div className="relative group">
            <Avatar className="h-24 w-24 cursor-pointer" onClick={handleAvatarClick}>
                <AvatarImage src={avatarPreview || ''} alt={fullName} />
                <AvatarFallback className="text-3xl">{getInitials(fullName)}</AvatarFallback>
            </Avatar>
            <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity" onClick={handleAvatarClick}>
                <Upload className="h-8 w-8 text-white" />
            </div>
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileChange}
              className="hidden"
              accept="image/*"
            />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{fullName}</h1>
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
               <p className="text-muted-foreground text-sm">You have {isCouponsLoading ? '...' : (coupons?.length || 0)} active coupons.</p>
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
            <CardHeader>
              <CardTitle>Profile Information</CardTitle>
              <CardDescription>Update your personal details here. Click "Save Changes" to apply.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" value={fullName} onChange={(e) => setFullName(e.target.value)} />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" type="email" value={user?.email || ''} disabled />
                </div>
              </div>
              <div className="space-y-1">
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" type="tel" placeholder="+233 12 345 6789" value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} />
              </div>
              <Button onClick={handleSaveChanges}>Save Changes</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
