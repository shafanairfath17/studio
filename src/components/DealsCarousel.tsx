'use client';

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Product } from '@/lib/types';
import ProductCard from './products/ProductCard';

interface DealsCarouselProps {
  products: Product[];
}

export default function DealsCarousel({ products }: DealsCarouselProps) {
  if (products.length === 0) return null;

  return (
    <section>
      <div className="text-center mb-8">
        <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
          Today's Top Deals
        </h2>
        <p className="mt-4 text-lg text-muted-foreground">
          Don't miss out on these limited-time offers!
        </p>
      </div>
      <Carousel
        opts={{
          align: 'start',
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent>
          {products.map((product) => (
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
