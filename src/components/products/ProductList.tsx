'use client';

import { useState, useMemo } from 'react';
import { Product } from '@/lib/types';
import ProductCard from './ProductCard';
import ProductFilters from './ProductFilters';

interface ProductListProps {
  allProducts: Product[];
}

export default function ProductList({ allProducts }: ProductListProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [priceRange, setPriceRange] = useState<number[]>([0, 2000]);
  const [sortBy, setSortBy] = useState('relevance');

  const filteredProducts = useMemo(() => {
    let products = allProducts;

    if (searchQuery) {
      products = products.filter((p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (category !== 'all') {
      products = products.filter((p) => p.category === category);
    }

    products = products.filter(
      (p) => (p.salePrice ?? p.price) >= priceRange[0] && (p.salePrice ?? p.price) <= priceRange[1]
    );

    switch (sortBy) {
      case 'price-asc':
        products.sort((a, b) => (a.salePrice ?? a.price) - (b.salePrice ?? b.price));
        break;
      case 'price-desc':
        products.sort((a, b) => (b.salePrice ?? b.price) - (a.salePrice ?? a.price));
        break;
      case 'rating':
        products.sort((a, b) => b.rating - a.rating);
        break;
      default:
        // Default relevance sort can be based on a mix of factors or just default order
        break;
    }

    return products;
  }, [allProducts, searchQuery, category, priceRange, sortBy]);
  
  const maxPrice = useMemo(() => Math.max(...allProducts.map(p => p.price)), [allProducts]);

  return (
    <section id="products" className="space-y-8">
      <div className="text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
          Explore Our Products
        </h2>
        <p className="mt-4 text-lg text-muted-foreground">
          Find what you're looking for from our curated collection.
        </p>
      </div>

      <ProductFilters
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        category={category}
        setCategory={setCategory}
        priceRange={priceRange}
        setPriceRange={setPriceRange}
        sortBy={sortBy}
        setSortBy={setSortBy}
        maxPrice={maxPrice}
      />
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
            <p className="text-muted-foreground">No products found matching your criteria.</p>
        </div>
      )}
    </section>
  );
}
