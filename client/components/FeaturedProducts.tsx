import { getProducts } from "@/services/product.service";
import ProductCard from "./ProductCard";

export default async function FeaturedProducts() {
  const products = await getProducts();

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10">
          <p className="font-semibold text-blue-700">
            Available in store
          </p>

          <h2 className="mt-2 text-3xl font-bold tracking-tight text-gray-900">
            Featured Products
          </h2>

          <p className="mt-3 max-w-2xl text-gray-600">
            Check current availability before visiting the store.
          </p>
        </div>

        {products.length === 0 ? (
          <p className="text-gray-600">No products available right now.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}