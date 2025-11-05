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
import { MoreHorizontal, File } from "lucide-react"

const mockAdminOrders = [
  {
    order: "ORD-2024-78921",
    customer: "Alex Doe",
    email: "alex.doe@example.com",
    date: "July 15, 2024",
    status: "Shipped",
    total: 165.00,
  },
  {
    order: "ORD-2024-78920",
    customer: "Jane Smith",
    email: "jane.smith@example.com",
    date: "July 15, 2024",
    status: "Pending",
    total: 89.99,
  },
  {
    order: "ORD-2024-78919",
    customer: "John Appleseed",
    email: "john.appleseed@example.com",
    date: "July 14, 2024",
    status: "Delivered",
    total: 350.00,
  },
  {
    order: "ORD-2024-78918",
    customer: "Sarah Lee",
    email: "sarah.lee@example.com",
    date: "July 14, 2024",
    status: "Delivered",
    total: 45.50,
  },
  {
    order: "ORD-2024-78917",
    customer: "Mike Chan",
    email: "mike.chan@example.com",
    date: "July 13, 2024",
    status: "Cancelled",
    total: 120.00,
  },
];


export default function AdminOrdersPage() {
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
            {mockAdminOrders.map(order => (
            <TableRow key={order.order}>
              <TableCell className="font-medium">{order.order}</TableCell>
              <TableCell>
                 <div className="font-medium">{order.customer}</div>
                 <div className="hidden text-sm text-muted-foreground md:inline">{order.email}</div>
              </TableCell>
              <TableCell className="hidden sm:table-cell">
                <Badge className="text-xs" variant={
                    order.status === 'Delivered' ? 'secondary' :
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
                      <DropdownMenuItem>Mark as Shipped</DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="text-destructive">
                        Cancel Order
                      </DropdownMenuItem>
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
