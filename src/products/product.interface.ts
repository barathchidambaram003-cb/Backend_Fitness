export type ProductCategory = 'equipment' | 'supplements';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: number; // in INR
  imageUrl: string;
  stock: number;
  description: string;
  brand?: string;
  rating?: number;
}