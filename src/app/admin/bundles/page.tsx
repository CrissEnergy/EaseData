
'use client';
import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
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
import { mockDataBundles } from '@/lib/data';
import type { DataBundle } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

export default function AdminBundlesPage() {
  const [bundles, setBundles] = useState<DataBundle[]>(mockDataBundles);
  const { toast } = useToast();

  const handlePriceChange = (id: string, newPrice: string) => {
    const price = parseFloat(newPrice);
    if (isNaN(price)) return;
    setBundles(bundles.map(b => b.id === id ? { ...b, price: price } : b));
  };
  
  const handleSaveChanges = () => {
    // In a real app, you'd send this data to your backend
    console.log("Saving changes:", bundles);
    toast({
        title: 'Changes Saved',
        description: 'Data bundle prices have been updated.',
    })
  };

  return (
    <div className="grid gap-8">
      <Card>
        <CardHeader>
          <CardTitle>Manage Data Bundles</CardTitle>
          <CardDescription>
            Update prices for mobile data bundles across all networks.
          </CardDescription>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Provider</TableHead>
                        <TableHead>Package Name</TableHead>
                        <TableHead>Data</TableHead>
                        <TableHead>Validity</TableHead>
                        <TableHead className="w-[200px]">Price (GH₵)</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {bundles.map(bundle => (
                        <TableRow key={bundle.id}>
                            <TableCell>{bundle.provider}</TableCell>
                            <TableCell>{bundle.packageName}</TableCell>
                            <TableCell>{bundle.data}</TableCell>
                            <TableCell>{bundle.validity}</TableCell>
                            <TableCell>
                                <Input
                                type="number"
                                value={bundle.price.toFixed(2)}
                                onChange={(e) => handlePriceChange(bundle.id, e.target.value)}
                                className="w-full"
                                />
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </CardContent>
      </Card>
       <div className="flex justify-end">
          <Button onClick={handleSaveChanges}>Save Changes</Button>
        </div>
    </div>
  );
}
