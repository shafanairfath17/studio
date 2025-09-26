'use client';

import Image from 'next/image';
import { Heart, ShoppingCart, Star } from 'lucide-react';
import { Product } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { useCart } from '@/hooks/useCart';
import { useWishlist } from '@/hooks/useWishlist';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const { wishlist, addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const handleAddToCartClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };
  
  const isWishlisted = isInWishlist(product.id);

  return (
    <div className="group relative overflow-hidden rounded-lg border bg-card text-card-foreground shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-1">
      <div className="relative">
        <Image
          src={product.imageUrl}
          alt={product.name}
          width={600}
          height={800}
          className="h-64 w-full object-cover transition-transform duration-300 group-hover:scale-105"
          data-ai-hint={product.imageHint}
        />
        {product.onSale && (
          <Badge
            variant="default"
            className="absolute top-3 left-3 bg-accent text-accent-foreground"
          >
            SALE
          </Badge>
        )}
         <Button
            variant="ghost"
            size="icon"
            className="absolute top-2 right-2 rounded-full bg-card/70 hover:bg-card"
            onClick={handleWishlistClick}
            aria-label="Add to wishlist"
          >
            <Heart className={cn("h-5 w-5", isWishlisted ? 'fill-red-500 text-red-500' : 'text-foreground')} />
        </Button>
      </div>
      <div className="p-4">
        <h3 className="font-headline text-lg font-semibold leading-tight truncate">{product.name}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{product.category}</p>
        <div className="mt-2 flex items-center justify-between">
          <div>
            {product.onSale ? (
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-bold text-primary">${product.salePrice}</span>
                <span className="text-sm text-muted-foreground line-through">${product.price}</span>
              </div>
            ) : (
              <span className="text-xl font-bold">${product.price}</span>
            )}
          </div>
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
            <span className="text-sm font-medium">{product.rating}</span>
          </div>
        </div>
      </div>
       <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-card to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex justify-center">
        <Button onClick={handleAddToCartClick} className="w-full bg-primary/90 hover:bg-primary" aria-label={`Add ${product.name} to cart`}>
          <ShoppingCart className="mr-2 h-4 w-4" />
          Add to Cart
        </Button>
      </div>
    </div>
  );
}
