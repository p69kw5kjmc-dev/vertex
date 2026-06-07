import productsData from '@/data/product_catalog.json';

export interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  subcategory: string;
  tags: string[];
  cost_price: number;
  retail_price: number;
  margin_percent: number;
  supplier_name: string;
  supplier_sku: string;
  shipping_days_estimate: string;
  colors: string[];
  sizes: string[];
  gender: string;
  weight_grams: number;
  images: string[];
}

export const products = (productsData as any).products as Product[];

export function getAllProducts() {
  return products;
}

export function getProductById(id: string) {
  return products.find(p => p.id === id);
}

export function getFeaturedProducts() {
  return products.slice(0, 4);
}

export function getProductsByCategory(category: string) {
  if (category === 'all') return products;
  return products.filter(p => p.category.toLowerCase() === category.toLowerCase());
}
