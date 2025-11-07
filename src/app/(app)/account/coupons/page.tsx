
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Gift, Copy } from "lucide-react";
import { BackButton } from '@/components/back-button';
import { useToast } from "@/hooks/use-toast";
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { collection } from "firebase/firestore";
import type { Coupon } from "@/lib/types";

export default function CouponsPage() {
  const firestore = useFirestore();
  const couponsCollection = useMemoFirebase(() => firestore ? collection(firestore, 'coupons') : null, [firestore]);
  const { data: coupons, isLoading } = useCollection<Coupon>(couponsCollection);
  const { toast } = useToast();

  const handleCopyCode = (code: string) => {
    if (!navigator.clipboard) {
      toast({
        variant: "destructive",
        title: "Copy Failed",
        description: "Clipboard access is not available in your browser. Please copy manually.",
      });
      return;
    }

    navigator.clipboard.writeText(code).then(() => {
      toast({
          title: "Code Copied!",
          description: `Coupon code "${code}" has been copied to your clipboard.`,
      })
    }).catch(err => {
       toast({
        variant: "destructive",
        title: "Copy Failed",
        description: "Could not copy to clipboard. Please try again or copy manually.",
      });
    });
  }

  return (
    <div className="container mx-auto max-w-4xl py-12 px-4">
      <BackButton />
      <div className="text-center mb-12 animate-in fade-in slide-in-from-top-10 duration-500">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter">Your Coupons</h1>
        <p className="mt-3 text-lg text-foreground/60">
          Use these codes at checkout to get a discount.
        </p>
      </div>

      {isLoading ? (
          <p>Loading coupons...</p>
      ) : coupons && coupons.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in slide-in-from-bottom-10 duration-500">
            {coupons.map((coupon, i) => (
                <Card key={coupon.id} className="glass-card" style={{ animationDelay: `${i * 100}ms`}}>
                    <CardHeader>
                        <div className="flex items-start justify-between">
                            <CardTitle className="flex items-center gap-2">
                                <Gift className="h-5 w-5 text-primary" />
                                <span>{coupon.description}</span>
                            </CardTitle>
                             <span className="text-xs font-semibold text-green-400">Active</span>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground text-sm mb-4">Click to copy the code.</p>
                        <div 
                            className="p-3 bg-muted/50 border-2 border-dashed border-muted-foreground/30 rounded-lg flex items-center justify-between cursor-pointer transition-colors hover:border-primary/50"
                            onClick={() => handleCopyCode(coupon.code)}
                        >
                            <span className="font-mono text-lg font-bold text-primary">{coupon.code}</span>
                            <Copy className="h-5 w-5 text-muted-foreground" />
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
      ) : (
         <div className="text-center py-20 animate-in fade-in zoom-in-95 duration-500">
            <h2 className="text-2xl font-semibold mb-2">No coupons available</h2>
            <p className="text-muted-foreground mb-6">Check back later for special offers and discounts.</p>
        </div>
      )}
    </div>
  );
}
