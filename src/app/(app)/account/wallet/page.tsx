
'use client';

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DollarSign, ArrowUp, ArrowDown, Trash2, Wifi } from "lucide-react";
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
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { useCart } from '@/context/cart-context';
import { useToast } from '@/hooks/use-toast';
import { BackButton } from '@/components/back-button';
import { usePaystackPayment } from 'react-paystack';
import type { PaystackProps } from 'react-paystack/dist/types';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import type { Transaction } from '@/lib/types';
import { format } from 'date-fns';

export default function WalletPage() {
  const { walletBalance, isWalletLoading, depositFunds } = useCart();
  const { toast } = useToast();
  const [depositAmount, setDepositAmount] = useState(50);
  const { user } = useUser();
  const firestore = useFirestore();

  const transactionsQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return query(
      collection(firestore, 'users', user.uid, 'transactions'),
      orderBy('date', 'desc')
    );
  }, [firestore, user]);
  
  const { data: transactions, isLoading } = useCollection<Transaction>(transactionsQuery);

  const paystackConfig: PaystackProps = {
      reference: (new Date()).getTime().toString(),
      email: user?.email || "user@example.com",
      amount: depositAmount * 100, // Amount in kobo
      publicKey: process.env.NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY || '',
  };

  const onPaymentSuccess = (reference: any) => {
    depositFunds(depositAmount);
    toast({
        title: "Deposit Successful",
        description: `GH₵${depositAmount.toFixed(2)} has been added to your wallet. Ref: ${reference.reference}`,
    });
  };

  const onPaymentClose = () => {
    toast({
        variant: "destructive",
        title: "Payment window closed",
        description: "The payment process was not completed.",
    });
  };

  const initializePayment = usePaystackPayment(paystackConfig);
  

  const getIconForType = (type: 'Purchase' | 'Deposit' | 'Data Bundle Purchase') => {
    switch (type) {
      case 'Deposit':
        return <ArrowDown className="h-3 w-3 mr-1 text-green-400"/>;
      case 'Purchase':
        return <ArrowUp className="h-3 w-3 mr-1 text-red-400"/>;
      case 'Data Bundle Purchase':
        return <Wifi className="h-3 w-3 mr-1 text-blue-400"/>;
      default:
        return null;
    }
  };

  return (
    <div className="container mx-auto max-w-4xl py-12 px-4">
      <BackButton />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left Column - Balance & Deposit */}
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
              ): (
                <p className="text-4xl font-bold tracking-tighter">GH₵{walletBalance.toFixed(2)}</p>
              )}
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button className="w-full mt-4">Deposit Funds</Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Deposit Funds</AlertDialogTitle>
                      <AlertDialogDescription>
                        Enter the amount you wish to deposit into your wallet. You will be redirected to Paystack to complete the payment.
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
                      <AlertDialogAction onClick={() => initializePayment({onSuccess: onPaymentSuccess, onClose: onPaymentClose})}>Proceed to Paystack</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Transaction History */}
        <div className="md:col-span-2 animate-in fade-in slide-in-from-right-10 duration-500">
          <Card className="glass-card h-full">
            <CardHeader>
              <CardTitle>Transaction History</CardTitle>
              <CardDescription>A record of your wallet activity.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {isLoading && <TableRow><TableCell colSpan={3}>Loading transactions...</TableCell></TableRow>}
                  {transactions && transactions.map((tx) => (
                    <TableRow key={tx.id}>
                      <TableCell className="text-muted-foreground">{tx.date ? format(new Date(tx.date), "MMM d, yyyy") : 'Pending'}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Badge variant={tx.type === 'Deposit' ? 'secondary' : 'outline'} className="py-1">
                            {getIconForType(tx.type)}
                            {tx.type}
                          </Badge>
                          <span>{tx.description}</span>
                        </div>
                      </TableCell>
                      <TableCell className={`text-right font-medium ${tx.amount > 0 ? 'text-green-400' : 'text-red-400'}`}>
                        {tx.amount > 0 ? '+' : ''}GH₵{tx.amount.toFixed(2)}
                      </TableCell>
                    </TableRow>
                  ))}
                   {!isLoading && transactions && transactions.length === 0 && (
                        <TableRow><TableCell colSpan={3} className="text-center">No transactions yet.</TableCell></TableRow>
                    )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
