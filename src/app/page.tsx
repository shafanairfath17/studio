import ProductList from '@/components/products/ProductList';
import { products } from '@/lib/products';
import DealsCarousel from '@/components/DealsCarousel';
import RecommendedProducts from '@/components/ai/RecommendedProducts';

export default function Home() {
  const dealProducts = products.filter((p) => p.onSale).slice(0, 5);
  const allProducts = products;

  return (
    <div className="space-y-12">
      <DealsCarousel products={dealProducts} />
      <RecommendedProducts allProducts={allProducts} />
      <ProductList allProducts={allProducts} />
    </div>
  );
}
