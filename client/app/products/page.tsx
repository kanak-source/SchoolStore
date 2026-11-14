import { Suspense } from "react";

import Navbar from "@/components/Navbar";
import ProductCard from "@/components/ProductCard";
import ProductFilters from "@/components/ProductFilters";
import {
  getProducts,
  type ProductFilters as ProductFiltersType,
} from "@/services/product.service";

interface ProductsPageProps {
  searchParams: Promise<{
    search?: string;
    category?: string;
    school?: string;
  }>;
}

async function ProductsList({
  searchParams,
}: {
  searchParams: ProductsPageProps["searchParams"];
}) {
  const params = await searchParams;

  const filters: ProductFiltersType = {
    search: params.search,
    category: params.category,
    school: params.school,
  };

  const products = await getProducts(filters);

  return (
    <>
      <div className="mb-8">
        <p className="text-sm text-gray-500">
          {products.length} {products.length === 1 ? "product" : "products"}{" "}
          found
        </p>
      </div>

      {products.length === 0 ? (
        <div className="rounded-xl border border-gray-200 bg-white p-10 text-center">
          <p className="text-gray-600">
            No products match your search.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </>
  );
}

export default function ProductsPage({
  searchParams,
}: ProductsPageProps) {
  return (
    <>
      <Navbar />

      <main>
        <section className="bg-blue-50 py-14">
          <div className="mx-auto max-w-7xl px-6">
            <p className="font-semibold text-blue-700">
              SchoolStore catalogue
            </p>

            <h1 className="mt-2 text-4xl font-bold tracking-tight text-gray-900">
              All Products
            </h1>

            <p className="mt-4 max-w-2xl text-gray-600">
              Browse available uniforms, books, footwear, stationery and
              school accessories before visiting the store.
            </p>
          </div>
        </section>

        <section className="bg-white py-16">
          <div className="mx-auto max-w-7xl px-6">
            <Suspense
  fallback={
    <div className="mb-10 rounded-xl border border-gray-200 bg-gray-50 p-5">
      <p className="text-gray-600">Loading filters...</p>
    </div>
  }
>
  <ProductFilters />
</Suspense>

<Suspense
  fallback={
    <p className="text-gray-600">
      Loading products...
    </p>
  }
>
  <ProductsList searchParams={searchParams} />
</Suspense>
          </div>
        </section>
      </main>
    </>
  );
}