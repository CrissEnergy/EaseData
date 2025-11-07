
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Package, FileText } from "lucide-react";
import Link from 'next/link';
import { BackButton } from '@/components/back-button';
import { useCollection, useFirestore, useMemoFirebase, useUser } from "@/firebase";
import { collection, query, where, orderBy } from "firebase/firestore";
import type { Order } from "@/lib/types";
import { format } from "date-fns";

const statusColors: { [key: string]: string } = {
  Shipped: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  Delivered: "bg-green-500/20 text-green-400 border-green-500/30",
  Pending: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  Cancelled: "bg-red-500/20 text-red-400 border-red-500/30",
};


export default function OrderHistoryPage() {
  const firestore = useFirestore();
  const { user } = useUser();
  
  const ordersQuery = useMemoFirebase(() => {
      if (!firestore || !user) return null;
      return query(
          collection(firestore, 'users', user.uid, 'orders'),
          orderBy('date', 'desc')
      );
  }, [firestore, user]);

  const { data: userOrders, isLoading } = useCollection<Order>(ordersQuery);

  return (
    <div className="container mx-auto max-w-4xl py-12 px-4">
      <BackButton />
      <div className="text-center mb-12 animate-in fade-in slide-in-from-top-10 duration-500">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter">Order History</h1>
        <p className="mt-3 text-lg text-foreground/60">
          Review your past purchases and track their status.
        </p>
      </div>

      <div className="space-y-6 animate-in fade-in slide-in-from-bottom-10 duration-500">
        {isLoading ? (
            <p>Loading orders...</p>
        ) : userOrders && userOrders.length > 0 ? userOrders.map((order, i) => (
          <Card key={order.id} className="glass-card" style={{ animationDelay: `${i * 100}ms`}}>
            <CardHeader className="flex flex-row justify-between items-start">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Package className="h-5 w-5 text-primary" />
                  <span>Order {order.order}</span>
                </CardTitle>
                <CardDescription>Placed on {order.date ? format(new Date(order.date), "MMMM d, yyyy") : 'Date not available'}</CardDescription>
              </div>
               <Badge variant="outline" className={`font-semibold ${statusColors[order.status]}`}>{order.status}</Badge>
            </CardHeader>
            <CardContent>
              <Separator className="my-4" />
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm text-muted-foreground">{order.items} item(s)</p>
                  <p className="text-xl font-bold">GH₵{order.total.toFixed(2)}</p>
                </div>
                <Button asChild variant="outline" disabled>
                  <Link href={`/account/orders/${order.order}`}>
                    <FileText className="mr-2 h-4 w-4" />
                    View Details
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        )) : (
            <div className="text-center py-20">
                <h2 className="text-2xl font-semibold mb-2">No orders yet</h2>
                <p className="text-muted-foreground mb-6">You haven't placed any orders with us yet.</p>
                <Button asChild>
                <Link href="/products">Start Shopping</Link>
                </Button>
            </div>
        )}
      </div>
    </div>
  );
}
