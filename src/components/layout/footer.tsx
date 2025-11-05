import { Logo } from '@/components/logo';
import { Shield } from 'lucide-react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-background">
      <div className="container mx-auto max-w-7xl px-4 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 text-sm text-foreground/60">
              Your one-stop shop for mini-import goods and mobile data bundles. Seamlessly integrated for your convenience.
            </p>
          </div>
          <div className="flex flex-wrap gap-12 sm:gap-16 text-sm">
            <div>
              <h3 className="font-semibold text-foreground">Shop</h3>
              <ul className="mt-4 space-y-3">
                <li><Link href="/products" className="text-foreground/60 hover:text-foreground transition-colors">All Products</Link></li>
                <li><Link href="/bundles" className="text-foreground/60 hover:text-foreground transition-colors">Data Bundles</Link></li>
                <li><Link href="/products?category=sneakers" className="text-foreground/60 hover:text-foreground transition-colors">Sneakers</Link></li>
                <li><Link href="/products?category=shirts" className="text-foreground/60 hover:text-foreground transition-colors">Shirts</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Account</h3>
              <ul className="mt-4 space-y-3">
                <li><Link href="/account" className="text-foreground/60 hover:text-foreground transition-colors">My Profile</Link></li>
                <li><Link href="/cart" className="text-foreground/60 hover:text-foreground transition-colors">Cart</Link></li>
                <li><Link href="/account/orders" className="text-foreground/60 hover:text-foreground transition-colors">Order History</Link></li>
                <li><Link href="/login" className="text-foreground/60 hover:text-foreground transition-colors">Login</Link></li>
              </ul>
            </div>
             <div>
              <h3 className="font-semibold text-foreground">Company</h3>
              <ul className="mt-4 space-y-3">
                <li><Link href="/about" className="text-foreground/60 hover:text-foreground transition-colors">About Us</Link></li>
                <li><Link href="/contact" className="text-foreground/60 hover:text-foreground transition-colors">Contact</Link></li>
                <li><Link href="/privacy" className="text-foreground/60 hover:text-foreground transition-colors">Privacy Policy</Link></li>
                <li><Link href="/terms" className="text-foreground/60 hover:text-foreground transition-colors">Terms of Service</Link></li>
                 <li>
                  <Link href="/admin" className="text-foreground/60 hover:text-foreground transition-colors flex items-center gap-2">
                    <Shield className="h-4 w-4" />
                    Admin
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-border/40 pt-8 text-center text-sm text-foreground/50">
          <p>&copy; {new Date().getFullYear()} EasePlug. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
