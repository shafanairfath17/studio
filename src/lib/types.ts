export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'Fashion' | 'Electronics' | 'Home Goods';
  imageUrl: string;
  imageHint: string;
  rating: number;
  stock: number;
  onSale?: boolean;
  salePrice?: number;
}
