'use client';

import Link from 'next/link';
import { Heart, ShoppingCart, Store } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/hooks/useCart';
import ShoppingCartSheet from '@/components/cart/ShoppingCart';
import { useWishlist } from '@/hooks/useWishlist';

export default function Header() {
  const { totalItems } = useCart();
  const { wishlist } = useWishlist();

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-sm">
      <div className="container flex h-16 items-center space-x-4 sm:justify-between sm:space-x-0">
        <Link href="/" className="flex items-center gap-2">
          <Store className="h-6 w-6 text-primary" />
          <span className="font-headline text-2xl font-bold">ShopSphere</span>
        </Link>
        
        <div className="flex flex-1 items-center justify-end space-x-4">
          <nav className="flex items-center space-x-2">
            <Link href="/wishlist" passHref>
              <Button variant="ghost" size="icon" aria-label="Wishlist">
                <div className="relative">
                  <Heart className="h-5 w-5" />
                  {wishlist.length > 0 && (
                     <span className="absolute -top-2 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-xs font-bold text-accent-foreground">
                       {wishlist.length}
                     </span>
                  )}
                </div>
              </Button>
            </Link>

            <ShoppingCartSheet>
              <Button variant="ghost" size="icon" aria-label="Shopping Cart">
                <div className="relative">
                  <ShoppingCart className="h-5 w-5" />
                  {totalItems > 0 && (
                    <span className="absolute -top-2 -right-3 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-xs font-bold text-accent-foreground">
                      {totalItems}
                    </span>
                  )}
                </div>
              </Button>
            </ShoppingCartSheet>
          </nav>
        </div>
      </div>
    </header>
  );
}
