
'use client';

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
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
import { MoreHorizontal, File, Trash2, ChevronDown } from "lucide-react"
import { useToast } from "@/hooks/use-toast";
import { CSVLink } from "react-csv";
import type { Order } from "@/lib/types";
import { useCollection, useFirestore, useMemoFirebase, updateDocumentNonBlocking, deleteDocumentNonBlocking } from "@/firebase";
import { collectionGroup, query, doc } from "firebase/firestore";
import { format } from "date-fns";

export default function AdminOrdersPage() {
  const firestore = useFirestore();
  const ordersQuery = useMemoFirebase(() => firestore ? query(collectionGroup(firestore, 'orders')) : null, [firestore]);
  const { data: orders, isLoading } = useCollection<Order>(ordersQuery);

  const { toast } = useToast();

  const handleStatusChange = (order: Order, status: "Shipped" | "Cancelled") => {
    if (!firestore) return;
    updateDocumentNonBlocking(doc(firestore, 'users', order.userId, 'orders', order.id), { status });
    toast({
      title: "Order Updated",
      description: `Order ${order.order} has been marked as ${status}.`
    });
  }

  const handleDeleteOrder = (order: Order) => {
    if (!firestore) return;
    deleteDocumentNonBlocking(doc(firestore, 'users', order.userId, 'orders', order.id));
    toast({
        title: 'Order Deleted',
        description: `Order ${order.order} has been successfully deleted.`,
        variant: 'destructive'
    })
  }

  const csvHeaders = [
    { label: "Order ID", key: "order" },
    { label: "Customer", key: "customer" },
    { label: "Email", key: "email" },
    { label: "Phone", key: "phone" },
    { label: "Date", key: "date" },
    { label: "Status", key: "status" },
    { label: "Total", key: "total" },
    { label: "Items", key: "items" },
    { label: "Type", key: "type" },
    { label: "Products", key: "products" },
  ];

  const csvData = orders ? orders.map(o => ({
    ...o,
    date: o.date ? format(new Date(o.date), "MMMM d, yyyy") : 'N/A',
    total: o.total.toFixed(2),
    type: o.type ?? 'Product',
    products: (o.products || []).map(p => `${p.name} (x${p.quantity})`).join(', '),
  })) : [];

  if (isLoading) {
      return <div>Loading orders...</div>
  }

  return (
     <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
            <CardTitle>Orders</CardTitle>
            <CardDescription>
            Manage your orders and view their status.
            </CardDescription>
        </div>
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button size="sm" variant="outline" className="gap-1">
                    <File className="h-4 w-4" />
                    <span>Export</span>
                    <ChevronDown className="h-4 w-4" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                 <DropdownMenuItem>
                    <CSVLink 
                        data={csvData}
                        headers={csvHeaders}
                        filename={"orders-export.csv"}
                        className="w-full text-left"
                        >
                        Export as Excel (CSV)
                    </CSVLink>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Order</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead className="hidden sm:table-cell">Products</TableHead>
              <TableHead className="hidden sm:table-cell">
                Status
              </TableHead>
              <TableHead className="hidden md:table-cell">
                Date
              </TableHead>
              <TableHead className="text-right">Amount</TableHead>
               <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders?.map(order => (
            <TableRow key={order.id}>
              <TableCell className="font-medium">{order.order}</TableCell>
              <TableCell>
                 <div className="font-medium">{order.customer}</div>
                 <div className="text-sm text-muted-foreground">{order.email}</div>
                 <div className="text-sm text-muted-foreground">{order.phone}</div>
              </TableCell>
               <TableCell className="hidden sm:table-cell">
                <div className="flex flex-col">
                  {(order.products || []).map(p => (
                    <span key={p.name} className="text-sm">{p.name} (x{p.quantity})</span>
                  ))}
                </div>
              </TableCell>
              <TableCell className="hidden sm:table-cell">
                <Badge className="text-xs" variant={
                    order.status === 'Delivered' ? 'secondary' :
                    order.status === 'Shipped' ? 'default' :
                    order.status === 'Cancelled' ? 'destructive' :
                    'outline'
                }>
                  {order.status}
                </Badge>
              </TableCell>
              <TableCell className="hidden md:table-cell">
                {order.date ? format(new Date(order.date), "MMMM d, yyyy") : 'N/A'}
              </TableCell>
              <TableCell className="text-right">GH₵{order.total.toFixed(2)}</TableCell>
               <TableCell>
                <AlertDialog>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        aria-haspopup="true"
                        size="icon"
                        variant="ghost"
                      >
                        <MoreHorizontal className="h-4 w-4" />
                        <span className="sr-only">Toggle menu</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Actions</DropdownMenuLabel>
                      <DropdownMenuItem>View Details</DropdownMenuItem>
                       {order.type === 'Product' && (
                        <>
                          <DropdownMenuItem onClick={() => handleStatusChange(order, 'Shipped')} disabled={order.status === 'Shipped' || order.status === 'Delivered' || order.status === 'Cancelled'}>
                            Mark as Shipped
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive" onClick={() => handleStatusChange(order, 'Cancelled')} disabled={order.status === 'Cancelled' || order.status === 'Delivered'}>
                            Cancel Order
                          </DropdownMenuItem>
                        </>
                       )}
                       <DropdownMenuSeparator />
                        <AlertDialogTrigger asChild>
                           <DropdownMenuItem className="text-destructive" onSelect={(e) => e.preventDefault()}>
                                <Trash2 className="mr-2 h-4 w-4" />
                                Delete Order
                            </DropdownMenuItem>
                        </AlertDialogTrigger>
                    </DropdownMenuContent>
                  </DropdownMenu>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                        This action cannot be undone. This will permanently delete the order <strong>{order.order}</strong>.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={() => handleDeleteOrder(order)}>
                        Delete
                        </AlertDialogAction>
                    </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </TableCell>
            </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
