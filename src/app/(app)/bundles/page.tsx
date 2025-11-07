
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Wifi } from "lucide-react";
import { useCart } from "@/context/cart-context";
import type { DataBundle } from "@/lib/types";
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
import { useState } from "react";
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { collection } from "firebase/firestore";

const ProviderIcon = ({ provider }: { provider: string }) => {
  // In a real app, you'd use actual logos.
  const colors: { [key: string]: string } = {
    MTN: "bg-yellow-400 text-black",
    Telecel: "bg-red-600 text-white",
    AirtelTigo: "bg-blue-600 text-white",
  };
  return (
    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs ${colors[provider]}`}>
      {provider.slice(0,3).toUpperCase()}
    </div>
  );
};

export default function BundlesPage() {
  const firestore = useFirestore();
  const bundlesCollection = useMemoFirebase(() => firestore ? collection(firestore, 'mobileBundles') : null, [firestore]);
  const { data: mockDataBundles, isLoading } = useCollection<DataBundle>(bundlesCollection);
  
  const providers = ["MTN", "Telecel", "AirtelTigo"];
  const { purchaseDataBundle } = useCart();
  const [selectedBundle, setSelectedBundle] = useState<DataBundle | null>(null);

  const handlePurchaseClick = (bundle: DataBundle) => {
    setSelectedBundle(bundle);
  }

  const handleConfirmPurchase = () => {
    if (selectedBundle) {
      purchaseDataBundle(selectedBundle);
    }
  }

  return (
    <div className="container mx-auto max-w-4xl py-12 px-4">
      <div className="text-center mb-12 animate-in fade-in slide-in-from-top-10 duration-500">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter">Mobile Data Bundles</h1>
        <p className="mt-3 text-lg text-foreground/60 max-w-2xl mx-auto">
          Stay connected. Top up your data instantly on any network.
        </p>
      </div>
      
      <Tabs defaultValue="MTN" className="w-full animate-in fade-in slide-in-from-top-12 duration-500">
        <TabsList className="grid w-full grid-cols-3 bg-card/60 p-1 h-auto mb-8">
          {providers.map(p => (
            <TabsTrigger key={p} value={p} className="py-2 data-[state=active]:bg-background/80">{p}</TabsTrigger>
          ))}
        </TabsList>
        {isLoading && <p>Loading bundles...</p>}
        {providers.map(provider => (
          <TabsContent key={provider} value={provider}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockDataBundles?.filter(b => b.provider === provider).map((bundle, i) => (
                <Card key={bundle.id} className="glass-card flex flex-col animate-in fade-in zoom-in-95" style={{ animationDelay: `${i * 50}ms`}}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                       <CardTitle>{bundle.packageName}</CardTitle>
                       <ProviderIcon provider={bundle.provider} />
                    </div>
                    <CardDescription>{bundle.dataAmount} valid for {bundle.validityPeriod}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1 flex flex-col justify-end">
                    <p className="text-3xl font-bold text-primary">GH₵{bundle.price.toFixed(2)}</p>
                  </CardContent>
                  <div className="p-4 pt-0">
                     <AlertDialog>
                        <AlertDialogTrigger asChild>
                           <Button className="w-full" onClick={() => handlePurchaseClick(bundle)}>
                            <Wifi className="mr-2 h-4 w-4" />
                            Purchase
                          </Button>
                        </AlertDialogTrigger>
                        {selectedBundle && (
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Confirm Purchase</AlertDialogTitle>
                              <AlertDialogDescription>
                                Are you sure you want to buy the {selectedBundle.provider} {selectedBundle.packageName} for GH₵{selectedBundle.price.toFixed(2)}? This amount will be deducted from your wallet.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction onClick={handleConfirmPurchase}>Confirm</AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        )}
                      </AlertDialog>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
