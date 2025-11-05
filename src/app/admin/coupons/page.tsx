
'use client';
import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useCart } from '@/context/cart-context';
import type { Coupon } from '@/lib/types';
import { MoreHorizontal, Trash2 } from 'lucide-react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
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

export default function AdminCouponsPage() {
  const { coupons, addCoupon, deleteCoupon } = useCart();
  const { toast } = useToast();
  
  const [newCouponCode, setNewCouponCode] = useState('');
  const [newCouponValue, setNewCouponValue] = useState('');
  const [newCouponType, setNewCouponType] = useState<'fixed' | 'percentage'>('fixed');

  const generateRandomCode = () => {
    const randomCode = Math.random().toString(36).substring(2, 10).toUpperCase();
    setNewCouponCode(randomCode);
  }

  const handleAddCoupon = () => {
    if (!newCouponCode || !newCouponValue) {
        toast({
            variant: 'destructive',
            title: 'Missing Fields',
            description: 'Please provide a code and value for the coupon.'
        });
        return;
    }

    const newCoupon: Omit<Coupon, 'id'> = {
        code: newCouponCode,
        type: newCouponType,
        value: parseFloat(newCouponValue),
        description: newCouponType === 'fixed' ? `GH₵${newCouponValue} off` : `${newCouponValue}% off`
    };

    addCoupon(newCoupon);

    toast({
        title: 'Coupon Created',
        description: `Coupon "${newCouponCode}" has been successfully created.`,
    });

    setNewCouponCode('');
    setNewCouponValue('');
  };

  const handleDeleteCoupon = (couponId: string, couponCode: string) => {
    deleteCoupon(couponId);
    toast({
        title: 'Coupon Deleted',
        description: `Coupon "${couponCode}" has been deleted.`,
    });
  };


  return (
    <div className="grid gap-8 md:grid-cols-3">
      <div className="md:col-span-1">
        <Card>
            <CardHeader>
            <CardTitle>Create Coupon</CardTitle>
            <CardDescription>
                Generate a new coupon for your customers.
            </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4">
                <div className="grid gap-2">
                    <Label htmlFor="coupon-code">Coupon Code</Label>
                    <div className="flex gap-2">
                        <Input id="coupon-code" value={newCouponCode} onChange={(e) => setNewCouponCode(e.target.value)} placeholder="e.g. SUMMER20" />
                        <Button variant="outline" onClick={generateRandomCode}>Generate</Button>
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="grid gap-2">
                        <Label htmlFor="coupon-value">Value</Label>
                        <Input id="coupon-value" type="number" value={newCouponValue} onChange={(e) => setNewCouponValue(e.target.value)} placeholder="e.g. 10" />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="coupon-type">Type</Label>
                         <Select value={newCouponType} onValueChange={(value) => setNewCouponType(value as 'fixed' | 'percentage')}>
                            <SelectTrigger id="coupon-type">
                                <SelectValue placeholder="Select type" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="fixed">Fixed Amount (GH₵)</SelectItem>
                                <SelectItem value="percentage">Percentage (%)</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>
            </CardContent>
            <CardFooter>
                 <Button onClick={handleAddCoupon}>Create Coupon</Button>
            </CardFooter>
        </Card>
      </div>
      <div className="md:col-span-2">
        <Card>
            <CardHeader>
                <CardTitle>Existing Coupons</CardTitle>
                <CardDescription>
                    A list of all currently active coupons.
                </CardDescription>
            </CardHeader>
            <CardContent>
                 <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Code</TableHead>
                            <TableHead>Type</TableHead>
                            <TableHead>Value</TableHead>
                            <TableHead><span className="sr-only">Actions</span></TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {coupons.map(coupon => (
                            <TableRow key={coupon.id}>
                                <TableCell className="font-mono font-medium">{coupon.code}</TableCell>
                                <TableCell className="capitalize">{coupon.type}</TableCell>
                                <TableCell>
                                    {coupon.type === 'fixed' ? `GH₵${coupon.value.toFixed(2)}` : `${coupon.value}%`}
                                </TableCell>
                                <TableCell className="text-right">
                                     <AlertDialog>
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button size="icon" variant="ghost">
                                                    <MoreHorizontal className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent>
                                                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                                <AlertDialogTrigger asChild>
                                                    <DropdownMenuItem className="text-destructive" onSelect={(e) => e.preventDefault()}>
                                                        <Trash2 className="mr-2 h-4 w-4" />
                                                        Delete
                                                    </DropdownMenuItem>
                                                </AlertDialogTrigger>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                         <AlertDialogContent>
                                            <AlertDialogHeader>
                                                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                                <AlertDialogDescription>
                                                This will permanently delete the coupon <strong>{coupon.code}</strong>. This action cannot be undone.
                                                </AlertDialogDescription>
                                            </AlertDialogHeader>
                                            <AlertDialogFooter>
                                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                <AlertDialogAction onClick={() => handleDeleteCoupon(coupon.id, coupon.code)}>
                                                Delete Coupon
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
      </div>
    </div>
  );
}
