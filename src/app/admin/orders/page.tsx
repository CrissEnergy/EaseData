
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
import { MoreHorizontal, File, Package, Wifi, Trash2, ChevronDown } from "lucide-react"
import { useCart } from "@/context/cart-context";
import { useToast } from "@/hooks/use-toast";
import { CSVLink } from "react-csv";
import type { Order } from "@/lib/types";
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import type { UserOptions } from 'jspdf-autotable';
import htmlToDocx from 'html-to-docx';
import { saveAs } from 'file-saver';

interface jsPDFWithAutoTable extends jsPDF {
  autoTable: (options: UserOptions) => void;
}

export default function AdminOrdersPage() {
  const { orders, updateOrderStatus, deleteOrder } = useCart();
  const { toast } = useToast();

  const handleStatusChange = (orderId: string, status: "Shipped" | "Cancelled") => {
    updateOrderStatus(orderId, status);
    toast({
      title: "Order Updated",
      description: `Order ${orderId} has been marked as ${status}.`
    });
  }

  const handleDeleteOrder = (orderId: string) => {
    deleteOrder(orderId);
    toast({
        title: 'Order Deleted',
        description: `Order ${orderId} has been successfully deleted.`,
        variant: 'destructive'
    })
  }

  const csvHeaders = [
    { label: "Order ID", key: "order" },
    { label: "Customer", key: "customer" },
    { label: "Email", key: "email" },
    { label: "Date", key: "date" },
    { label: "Status", key: "status" },
    { label: "Total", key: "total" },
    { label: "Items", key: "items" },
    { label: "Type", key: "type" },
  ];

  const csvData = orders.map(o => ({
    ...o,
    total: o.total.toFixed(2),
    type: o.type ?? 'Product',
  }));

  const exportPDF = () => {
    const doc = new jsPDF() as jsPDFWithAutoTable;
    doc.autoTable({
        head: [['Order ID', 'Customer', 'Date', 'Status', 'Type', 'Total']],
        body: orders.map(o => [o.order, o.customer, o.date, o.status, o.type ?? 'Product', `GH₵${o.total.toFixed(2)}`])
    });
    doc.save('orders.pdf');
  };

  const exportWord = async () => {
    let tableHtml = `
        <table style="width: 100%; border-collapse: collapse;">
            <thead>
                <tr>
                    <th style="border: 1px solid black; padding: 8px;">Order ID</th>
                    <th style="border: 1px solid black; padding: 8px;">Customer</th>
                    <th style="border: 1px solid black; padding: 8px;">Date</th>
                    <th style="border: 1px solid black; padding: 8px;">Status</th>
                    <th style="border: 1px solid black; padding: 8px;">Type</th>
                    <th style="border: 1px solid black; padding: 8px;">Total</th>
                </tr>
            </thead>
            <tbody>
                ${orders.map(o => `
                    <tr>
                        <td style="border: 1px solid black; padding: 8px;">${o.order}</td>
                        <td style="border: 1px solid black; padding: 8px;">${o.customer}</td>
                        <td style="border: 1px solid black; padding: 8px;">${o.date}</td>
                        <td style="border: 1px solid black; padding: 8px;">${o.status}</td>
                        <td style="border: 1px solid black; padding: 8px;">${o.type ?? 'Product'}</td>
                        <td style="border: 1px solid black; padding: 8px;">GH₵${o.total.toFixed(2)}</td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
    const fileBuffer = await htmlToDocx(tableHtml, undefined, {
        table: { row: { cantSplit: true } },
        footer: true,
        pageNumber: true,
    });
    saveAs(fileBuffer as Blob, 'orders.docx');
  };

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
                <DropdownMenuItem onClick={exportPDF}>Export as PDF</DropdownMenuItem>
                <DropdownMenuItem onClick={exportWord}>Export as Word</DropdownMenuItem>
                 <DropdownMenuItem asChild>
                    <CSVLink 
                        data={csvData}
                        headers={csvHeaders}
                        filename={"orders-export.csv"}
                        className="relative flex w-full cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50"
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
                          <DropdownMenuItem onClick={() => handleStatusChange(order.order, 'Shipped')} disabled={order.status === 'Shipped' || order.status === 'Delivered' || order.status === 'Cancelled'}>
                            Mark as Shipped
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive" onClick={() => handleStatusChange(order.order, 'Cancelled')} disabled={order.status === 'Cancelled' || order.status === 'Delivered'}>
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
                        <AlertDialogAction onClick={() => handleDeleteOrder(order.order)}>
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
