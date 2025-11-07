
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
import type { DataBundle } from '@/lib/types';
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
import { MoreHorizontal, Pencil, Trash2 } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { useCollection, useFirestore, useMemoFirebase, addDocumentNonBlocking, updateDocumentNonBlocking, deleteDocumentNonBlocking } from '@/firebase';
import { collection, doc } from 'firebase/firestore';

export default function AdminBundlesPage() {
  const firestore = useFirestore();
  const bundlesCollection = useMemoFirebase(() => firestore ? collection(firestore, 'mobileBundles') : null, [firestore]);
  const { data: dataBundles, isLoading } = useCollection<DataBundle>(bundlesCollection);
  const { toast } = useToast();
  
  const [isEditing, setIsEditing] = useState<DataBundle | null>(null);

  const [provider, setProvider] = useState<'MTN' | 'Telecel' | 'AirtelTigo'>('MTN');
  const [packageName, setPackageName] = useState('');
  const [dataAmount, setDataAmount] = useState('');
  const [validityPeriod, setValidityPeriod] = useState('');
  const [price, setPrice] = useState('');
  
  const resetForm = () => {
    setIsEditing(null);
    setProvider('MTN');
    setPackageName('');
    setDataAmount('');
    setValidityPeriod('');
    setPrice('');
  }

  const handleEditClick = (bundle: DataBundle) => {
    setIsEditing(bundle);
    setProvider(bundle.provider);
    setPackageName(bundle.packageName);
    setDataAmount(bundle.dataAmount);
    setValidityPeriod(bundle.validityPeriod);
    setPrice(bundle.price.toString());
  }
  
  const deleteBundle = (bundleId: string) => {
    if (!firestore) return;
    deleteDocumentNonBlocking(doc(firestore, 'mobileBundles', bundleId));
    toast({
        title: 'Bundle Deleted',
        description: 'The data bundle has been deleted.',
        variant: 'destructive'
    })
  }

  const handleSubmit = () => {
    if (!firestore || !provider || !packageName || !dataAmount || !validityPeriod || !price) {
      toast({ variant: 'destructive', title: 'Missing Fields', description: 'Please fill out all fields.' });
      return;
    }
    
    const bundleData = {
      provider,
      packageName,
      dataAmount: dataAmount,
      validityPeriod: validityPeriod,
      price: parseFloat(price),
    };

    if (isEditing) {
      updateDocumentNonBlocking(doc(firestore, 'mobileBundles', isEditing.id), bundleData);
      toast({ title: 'Bundle Updated', description: `The ${packageName} bundle has been updated.`});
    } else {
      if (!bundlesCollection) return;
      addDocumentNonBlocking(bundlesCollection, bundleData);
      toast({ title: 'Bundle Added', description: `The ${packageName} bundle has been added.`});
    }
    
    resetForm();
  };
  
  if (isLoading) {
      return <div>Loading bundles...</div>
  }

  return (
    <div className="grid gap-8 md:grid-cols-3">
      <div className="md:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle>{isEditing ? 'Edit Bundle' : 'Add New Bundle'}</CardTitle>
            <CardDescription>{isEditing ? 'Update the details for this mobile data bundle.' : 'Fill out the form below to create a new mobile data bundle that customers can purchase.'}</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="provider">Provider</Label>
              <Select value={provider} onValueChange={(v) => setProvider(v as any)}>
                <SelectTrigger id="provider">
                  <SelectValue placeholder="Select provider" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="MTN">MTN</SelectItem>
                  <SelectItem value="Telecel">Telecel</SelectItem>
                  <SelectItem value="AirtelTigo">AirtelTigo</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="package-name">Package Name</Label>
              <Input id="package-name" value={packageName} onChange={(e) => setPackageName(e.target.value)} placeholder="e.g. 5GB Daily" />
            </div>
             <div className="grid gap-2">
              <Label htmlFor="data">Data Amount</Label>
              <Input id="data" value={dataAmount} onChange={(e) => setDataAmount(e.target.value)} placeholder="e.g. 5GB" />
            </div>
             <div className="grid gap-2">
              <Label htmlFor="validity">Validity</Label>
              <Input id="validity" value={validityPeriod} onChange={(e) => setValidityPeriod(e.target.value)} placeholder="e.g. 30 Days" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="price">Price (GH₵)</Label>
              <Input id="price" type="number" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="e.g. 20.00" />
            </div>
          </CardContent>
          <CardFooter className="flex justify-between">
            <Button onClick={handleSubmit}>
                {isEditing ? 'Update Bundle' : 'Add Bundle'}
            </Button>
            {isEditing && (
                <Button variant="outline" onClick={resetForm}>Cancel</Button>
            )}
          </CardFooter>
        </Card>
      </div>
      <div className="md:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle>Manage Data Bundles</CardTitle>
            <CardDescription>View, edit, or delete existing mobile data bundles available for purchase.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Provider</TableHead>
                  <TableHead>Package</TableHead>
                  <TableHead>Data</TableHead>
                  <TableHead>Validity</TableHead>
                  <TableHead className="text-right">Price</TableHead>
                  <TableHead><span className="sr-only">Actions</span></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {dataBundles?.map(bundle => (
                  <TableRow key={bundle.id}>
                    <TableCell>{bundle.provider}</TableCell>
                    <TableCell>{bundle.packageName}</TableCell>
                    <TableCell>{bundle.dataAmount}</TableCell>
                    <TableCell>{bundle.validityPeriod}</TableCell>
                    <TableCell className="text-right">GH₵{bundle.price.toFixed(2)}</TableCell>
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
                                <DropdownMenuItem onSelect={() => handleEditClick(bundle)}>
                                    <Pencil className="mr-2 h-4 w-4" />
                                    Edit
                                </DropdownMenuItem>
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
                                This will permanently delete the <strong>{bundle.packageName}</strong> bundle. This action cannot be undone.
                                </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction onClick={() => deleteBundle(bundle.id)}>Delete</AlertDialogAction>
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
