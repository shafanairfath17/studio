'use client';

import { useState, useEffect } from 'react';
import { Product } from '@/lib/types';
import { productRecommendations } from '@/ai/flows/product-recommendations';
import ProductCard from '@/components/products/ProductCard';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Skeleton } from '../ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { Terminal } from 'lucide-react';

interface RecommendedProductsProps {
  allProducts: Product[];
}

export default function RecommendedProducts({
  allProducts,
}: RecommendedProductsProps) {
  const [recommendations, setRecommendations] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchRecommendations() {
      try {
        setLoading(true);
        setError(null);
        // In a real app, browsing and purchase history would be dynamic
        const browsingHistory = 'Stylish Blue T-shirt, Floral Summer Dress';
        const purchaseHistory = 'Comfort Running Shoes';
        const productCatalog = allProducts.map((p) => p.name).join(', ');

        const result = await productRecommendations({
          browsingHistory,
          purchaseHistory,
          productCatalog,
        });

        const recommendedNames = result.recommendedProducts
          .split(',')
          .map((name) => name.trim());
        
        const recommendedProducts = allProducts.filter((p) =>
          recommendedNames.includes(p.name)
        );

        setRecommendations(recommendedProducts);
      } catch (e) {
        console.error('Failed to fetch recommendations:', e);
        setError('Could not load recommendations at this time.');
      } finally {
        setLoading(false);
      }
    }

    fetchRecommendations();
  }, [allProducts]);

  if (loading) {
    return (
        <section>
             <div className="mb-8">
                <h2 className="font-headline text-3xl font-bold tracking-tight">
                    Recommended For You
                </h2>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {[...Array(4)].map((_, i) => (
                    <div key={i} className="space-y-2">
                        <Skeleton className="h-64 w-full" />
                        <Skeleton className="h-6 w-3/4" />
                        <Skeleton className="h-4 w-1/2" />
                    </div>
                ))}
            </div>
        </section>
    );
  }

  if (error) {
    return (
      <Alert variant="destructive">
        <Terminal className="h-4 w-4" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    );
  }

  if (recommendations.length === 0) {
    return null;
  }

  return (
    <section>
       <div className="mb-8">
        <h2 className="font-headline text-3xl font-bold tracking-tight">
          Recommended For You
        </h2>
        <p className="mt-2 text-lg text-muted-foreground">
          Based on your activity, we think you'll love these.
        </p>
      </div>
      <Carousel
        opts={{
          align: 'start',
        }}
        className="w-full"
      >
        <CarouselContent>
          {recommendations.map((product) => (
            <CarouselItem key={product.id} className="md:basis-1/2 lg:basis-1/3 xl:basis-1/4">
              <div className="p-1">
                <ProductCard product={product} />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="hidden sm:flex" />
        <CarouselNext className="hidden sm:flex" />
      </Carousel>
    </section>
  );
}
