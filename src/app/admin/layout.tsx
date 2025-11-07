
'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Home,
  ShoppingCart,
  Package,
  Users,
  LineChart,
  PanelLeft,
  Settings,
  Ticket,
  Wifi,
} from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetHeader } from '@/components/ui/sheet';
import { Logo } from '@/components/logo';
import { useUser } from '@/firebase';
import { useEffect } from 'react';

const navLinks = [
  { href: '/admin', label: 'Dashboard', icon: Home },
  { href: '/admin/orders', label: 'Orders', icon: ShoppingCart },
  { href: '/admin/products', label: 'Products', icon: Package },
  { href: '/admin/bundles', label: 'Bundles', icon: Wifi },
  { href: '/admin/customers', label: 'Customers', icon: Users },
  { href: '/admin/coupons', label: 'Coupons', icon: Ticket },
];

function AdminSidebarNav() {
  const pathname = usePathname();

  return (
    <nav className="grid items-start px-4 text-sm font-medium">
      {navLinks.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={cn(
            'flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary',
            pathname === link.href && 'bg-muted text-primary'
          )}
        >
          <link.icon className="h-4 w-4" />
          {link.label}
        </Link>
      ))}
    </nav>
  );
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    // If loading is finished and there's no user, redirect to login page.
    // We also make sure we are not already on the login page to avoid a redirect loop.
    if (!isUserLoading && !user && pathname !== '/admin/login') {
      router.replace('/admin/login');
    }
  }, [user, isUserLoading, router, pathname]);

  // While checking for user, you can show a loader, or null.
  if (isUserLoading && pathname !== '/admin/login') {
    return <div className="flex h-screen items-center justify-center">Loading Admin Panel...</div>;
  }
  
  // If user is not logged in and we are not on the login page, return null to prevent rendering children.
  if (!user && pathname !== '/admin/login') {
      return null;
  }
  
  // If we are on the login page, render only the children (the login page itself)
  if (pathname === '/admin/login') {
      return <>{children}</>;
  }


  return (
    <div className="grid min-h-screen w-full lg:grid-cols-[280px_1fr]">
      <div className="hidden border-r bg-muted/40 lg:block">
        <div className="flex h-full max-h-screen flex-col gap-2">
          <div className="flex h-[60px] items-center border-b px-6">
            <Logo />
          </div>
          <div className="flex-1 overflow-auto py-2">
            <AdminSidebarNav />
          </div>
        </div>
      </div>
      <div className="flex flex-col">
        <header className="flex h-[60px] items-center gap-4 border-b bg-muted/40 px-6">
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="shrink-0 lg:hidden"
              >
                <PanelLeft className="h-5 w-5" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="flex flex-col p-0">
               <SheetHeader className="border-b px-6 flex h-[60px] items-center">
                 <Logo />
                 <SheetTitle className="sr-only">Admin Menu</SheetTitle>
               </SheetHeader>
              <AdminSidebarNav />
            </SheetContent>
          </Sheet>
          <div className="w-full flex-1">
             <h1 className="text-xl font-semibold">Admin Panel</h1>
          </div>
           <Button variant="ghost" size="icon" asChild>
              <Link href="/account">
                <Settings className="h-5 w-5" />
              </Link>
            </Button>
        </header>
        <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
