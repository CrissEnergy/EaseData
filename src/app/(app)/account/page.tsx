'use client';

import { useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DollarSign, Gift, Edit } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useCart } from '@/context/cart-context';
import { useToast } from '@/hooks/use-toast';

export default function AccountPage() {
  const { walletBalance, depositFunds } = useCart();
  const { toast } = useToast();
  const [depositAmount, setDepositAmount] = useState(50);
  
  const user = {
    name: "Alex Doe",
    email: "alex.doe@example.com",
    initials: "AD",
    avatarUrl: "https://i.pravatar.cc/150?u=a042581f4e29026704d",
  };

  const handleDeposit = () => {
    if(depositAmount > 0) {
      depositFunds(depositAmount);
      toast({
        title: "Deposit Successful",
        description: `GH₵${depositAmount.toFixed(2)} has been added to your wallet.`,
      })
    }
  };

  return (
    <div className="container mx-auto max-w-5xl py-12 px-4">
      <div className="flex items-center gap-6 mb-12 animate-in fade-in slide-in-from-top-10 duration-500">
        <Avatar className="h-24 w-24">
          <AvatarImage src={user.avatarUrl} alt={user.name} data-ai-hint="user avatar" />
          <AvatarFallback className="text-3xl">{user.initials}</AvatarFallback>
        </Avatar>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{user.name}</h1>
          <p className="text-muted-foreground">{user.email}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left Column - Wallet */}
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
              <p className="text-4xl font-bold tracking-tighter">GH₵{walletBalance.toFixed(2)}</p>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button className="w-full mt-4">Deposit Funds</Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Deposit Funds</AlertDialogTitle>
                      <AlertDialogDescription>
                        Enter the amount you wish to deposit into your wallet.
                        This will simulate a Paystack transaction.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <div className="py-4">
                      <Label htmlFor="amount" className="text-right">
                        Amount (GH₵)
                      </Label>
                      <Input
                        id="amount"
                        type="number"
                        value={depositAmount}
                        onChange={(e) => setDepositAmount(Number(e.target.value))}
                        className="w-full mt-2"
                      />
                    </div>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction onClick={handleDeposit}>Proceed</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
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
               <p className="text-muted-foreground text-sm">You have 3 active coupons.</p>
               <Button variant="outline" className="w-full mt-3">View Coupons</Button>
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
                  <Input id="name" defaultValue={user.name} />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" type="email" defaultValue={user.email} disabled />
                </div>
              </div>
              <div className="space-y-1">
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" type="tel" placeholder="+233 12 345 6789" />
              </div>
              <Button>Save Changes</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
