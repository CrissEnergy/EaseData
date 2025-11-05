'use client';

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DollarSign, ArrowUp, ArrowDown, Trash2 } from "lucide-react";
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

const initialTransactions = [
  { id: 'txn1', type: 'Purchase' as const, description: 'Order ORD-2024-78921', amount: -165.00, date: '2024-07-15' },
  { id: 'txn2', type: 'Deposit' as const, description: 'Paystack Deposit', amount: 200.00, date: '2024-07-14' },
  { id: 'txn3', type: 'Purchase' as const, description: 'Order ORD-2024-78905', amount: -45.00, date: '2024-07-10' },
  { id: 'txn4', type: 'Purchase' as const, description: 'Order ORD-2024-78853', amount: -310.00, date: '2024-06-28' },
  { id: 'txn5', type: 'Deposit' as const, description: 'Paystack Deposit', amount: 500.00, date: '2024-06-27' },
];


export default function WalletPage() {
  const { walletBalance, depositFunds } = useCart();
  const { toast } = useToast();
  const [depositAmount, setDepositAmount] = useState(50);
  const [transactions, setTransactions] = useState(initialTransactions);

  const handleDeposit = () => {
    if(depositAmount > 0) {
      depositFunds(depositAmount);
      // Add new transaction to history
      const newTx = {
        id: `txn${Date.now()}`,
        type: 'Deposit' as const,
        description: 'Paystack Deposit',
        amount: depositAmount,
        date: new Date().toISOString().split('T')[0],
      };
      setTransactions([newTx, ...transactions]);

      toast({
        title: "Deposit Successful",
        description: `GH₵${depositAmount.toFixed(2)} has been added to your wallet.`,
      })
    }
  };

  const handleDeleteTransaction = (id: string) => {
    setTransactions(transactions.filter(tx => tx.id !== id));
    toast({
        title: 'Transaction Removed',
        description: 'The transaction has been removed from your history.',
    });
  }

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
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {transactions.map((tx) => (
                    <TableRow key={tx.id}>
                      <TableCell className="text-muted-foreground">{tx.date}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Badge variant={tx.type === 'Deposit' ? 'secondary' : 'outline'} className="py-1">
                            {tx.type === 'Deposit' ? <ArrowDown className="h-3 w-3 mr-1 text-green-400"/> : <ArrowUp className="h-3 w-3 mr-1 text-red-400"/>}
                            {tx.type}
                          </Badge>
                          <span>{tx.description}</span>
                        </div>
                      </TableCell>
                      <TableCell className={`text-right font-medium ${tx.amount > 0 ? 'text-green-400' : 'text-red-400'}`}>
                        {tx.amount > 0 ? '+' : ''}GH₵{tx.amount.toFixed(2)}
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive" onClick={() => handleDeleteTransaction(tx.id)}>
                            <Trash2 className="h-4 w-4" />
                            <span className="sr-only">Delete transaction</span>
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
