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
export interface ProductFilters {
  search?: string;
  category?: string;
  school?: string;
}
export async function getProducts(
  filters: ProductFilters = {}
): Promise<Product[]> {
  const params = new URLSearchParams();

  if (filters.search) {
    params.set("search", filters.search);
  }

  if (filters.category) {
    params.set("category", filters.category);
  }

  if (filters.school) {
    params.set("school", filters.school);
  }

  const queryString = params.toString();

  const url = queryString
    ? `${API_URL}/products?${queryString}`
    : `${API_URL}/products`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  const result: ProductsResponse = await response.json();

  return result.data;
}