import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="bg-blue-50">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:py-28">
        <div className="max-w-3xl">

          <p className="mb-4 font-semibold text-blue-700">
            School essentials made easier
          </p>

          <h1 className="text-4xl font-bold tracking-tight text-gray-900 md:text-5xl lg:text-6xl">
            Find what you need before you visit the store.
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-600">
            Check availability of uniforms, books, footwear, stationery and
            other school essentials. Reserve available products and collect
            them directly from the store.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/products"
              className="rounded-lg bg-blue-700 px-6 py-3 font-semibold text-white transition hover:bg-blue-800"
            >
              Browse Products
            </Link>

            <Link
              href="/schools"
              className="rounded-lg border border-gray-300 bg-white px-6 py-3 font-semibold text-gray-800 transition hover:bg-gray-50"
            >
              Shop by School
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}