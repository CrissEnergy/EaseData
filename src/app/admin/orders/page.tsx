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
import { MoreHorizontal, File, Package, Wifi } from "lucide-react"
import { useCart } from "@/context/cart-context";
import { useToast } from "@/hooks/use-toast";

export default function AdminOrdersPage() {
  const { orders, updateOrderStatus } = useCart();
  const { toast } = useToast();

  const handleStatusChange = (orderId: string, status: "Shipped" | "Cancelled") => {
    updateOrderStatus(orderId, status);
    toast({
      title: "Order Updated",
      description: `Order ${orderId} has been marked as ${status}.`
    });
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
        <Button size="sm" variant="outline" className="gap-1">
          <File className="h-4 w-4" />
          Export
        </Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Order</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead className="hidden sm:table-cell">Type</TableHead>
              <TableHead className="hidden sm:table-cell">
                Status
              </TableHead>
              <TableHead className="hidden sm:table-cell">
                Date
              </TableHead>
              <TableHead className="text-right">Amount</TableHead>
               <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.map(order => (
            <TableRow key={order.order}>
              <TableCell className="font-medium">{order.order}</TableCell>
              <TableCell>
                 <div className="font-medium">{order.customer}</div>
                 <div className="hidden text-sm text-muted-foreground md:inline">{order.email}</div>
              </TableCell>
              <TableCell className="hidden sm:table-cell">
                <Badge variant="outline" className="gap-1">
                  {order.type === 'Bundle' ? <Wifi className="h-3 w-3"/> : <Package className="h-3 w-3"/>}
                  {order.type ?? 'Product'}
                </Badge>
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
                {order.date}
              </TableCell>
              <TableCell className="text-right">GH₵{order.total.toFixed(2)}</TableCell>
               <TableCell>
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
                          <DropdownMenuItem onClick={() => handleStatusChange(order.order, 'Shipped')} disabled={order.status === 'Shipped' || order.status === 'Delivered' || order.status === 'Cancelled'}>
                            Mark as Shipped
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-destructive" onClick={() => handleStatusChange(order.order, 'Cancelled')} disabled={order.status === 'Cancelled' || order.status === 'Delivered'}>
                            Cancel Order
                          </DropdownMenuItem>
                        </>
                       )}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
            </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
