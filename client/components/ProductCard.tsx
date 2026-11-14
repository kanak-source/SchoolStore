import Link from "next/link";
import type { Product } from "@/services/product.service";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const firstVariant = product.variants[0];

  const totalAvailableStock = product.variants.reduce(
    (total, variant) =>
      total + (variant.stockQuantity - variant.reservedQuantity),
    0
  );

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white transition hover:-translate-y-1 hover:shadow-lg">
      <div className="flex h-48 items-center justify-center bg-gray-100">
        <span className="text-5xl font-bold text-gray-300">
          {product.name.charAt(0)}
        </span>
      </div>

      <div className="p-6">
        <p className="text-sm font-semibold text-blue-700">
          {product.category.name}
        </p>

        <h3 className="mt-2 text-xl font-semibold text-gray-900">
          {product.name}
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-6 text-gray-600">
          {product.description}
        </p>

        {product.schools.length > 0 && (
          <p className="mt-3 text-sm text-gray-500">
            {product.schools.map((school) => school.name).join(", ")}
          </p>
        )}

        <div className="mt-5 flex items-center justify-between">
          <div>
            {firstVariant && (
              <p className="text-lg font-bold text-gray-900">
                ₹{firstVariant.price}
              </p>
            )}

            <p
              className={`mt-1 text-sm font-medium ${
                totalAvailableStock > 0 ? "text-green-600" : "text-red-600"
              }`}
            >
              {totalAvailableStock > 0
                ? `${totalAvailableStock} available`
                : "Out of stock"}
            </p>
          </div>

          <Link
            href={`/products/${product.slug}`}
            className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-800"
          >
            View
          </Link>
        </div>
      </div>
    </div>
  );
}