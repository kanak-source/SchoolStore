import Link from "next/link";

const categories = [
  {
    name: "Uniforms",
    description: "Shirts, trousers, skirts, blazers and school uniforms.",
    href: "/products?category=uniforms",
  },
  {
    name: "Books",
    description: "Textbooks, workbooks and other academic books.",
    href: "/products?category=books",
  },
  {
    name: "Footwear",
    description: "School shoes and other required footwear.",
    href: "/products?category=footwear",
  },
  {
    name: "Stationery",
    description: "Notebooks, pens, pencils and everyday school supplies.",
    href: "/products?category=stationery",
  },
  {
    name: "Accessories",
    description: "Belts, ties, socks and other school accessories.",
    href: "/products?category=accessories",
  },
];

export default function CategorySection() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10">
          <p className="font-semibold text-blue-700">
            Everything in one place
          </p>

          <h2 className="mt-2 text-3xl font-bold tracking-tight text-gray-900">
            Shop by Category
          </h2>

          <p className="mt-3 max-w-2xl text-gray-600">
            Browse school essentials by category and quickly find the products
            you need.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <Link
              key={category.name}
              href={category.href}
              className="group rounded-xl border border-gray-200 bg-white p-6 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-50 text-xl font-bold text-blue-700">
                {category.name.charAt(0)}
              </div>

              <h3 className="text-xl font-semibold text-gray-900 group-hover:text-blue-700">
                {category.name}
              </h3>

              <p className="mt-2 leading-6 text-gray-600">
                {category.description}
              </p>

              <p className="mt-5 font-semibold text-blue-700">
                Browse products →
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}