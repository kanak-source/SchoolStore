import Link from "next/link";

export default function Navbar() {
  return (
    <header className="border-b border-gray-200 bg-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        
        {/* Brand */}
        <Link href="/" className="text-2xl font-bold text-blue-700">
          SchoolStore
        </Link>

        {/* Navigation Links */}
        <div className="hidden items-center gap-8 md:flex">
          <Link
            href="/"
            className="text-sm font-medium text-gray-700 transition hover:text-blue-700"
          >
            Home
          </Link>

          <Link
            href="/products"
            className="text-sm font-medium text-gray-700 transition hover:text-blue-700"
          >
            Products
          </Link>

          <Link
            href="/schools"
            className="text-sm font-medium text-gray-700 transition hover:text-blue-700"
          >
            Schools
          </Link>

          <Link
            href="/about"
            className="text-sm font-medium text-gray-700 transition hover:text-blue-700"
          >
            About
          </Link>
        </div>

        {/* Login */}
        <Link
          href="/login"
          className="rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
        >
          Login
        </Link>

      </nav>
    </header>
  );
}