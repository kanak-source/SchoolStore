export interface Category {
  id: number;
  name: string;
  slug: string;
  description: string | null;
}

export interface School {
  id: number;
  name: string;
  slug: string;
  address: string | null;
  logoUrl: string | null;
}

export interface ProductImage {
  id: number;
  imageUrl: string;
  altText: string | null;
  sortOrder: number;
}

export interface ProductVariant {
  id: number;
  name: string;
  sku: string;
  price: string;
  stockQuantity: number;
  reservedQuantity: number;
  isActive: boolean;
}

export interface Product {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  isActive: boolean;
  category: Category;
  schools: School[];
  images: ProductImage[];
  variants: ProductVariant[];
}

interface ProductsResponse {
  success: boolean;
  count: number;
  data: Product[];
}

const API_URL = "http://localhost:5001/api";

export async function getProducts(): Promise<Product[]> {
  const response = await fetch(`${API_URL}/products`);

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  const result: ProductsResponse = await response.json();

  return result.data;
}