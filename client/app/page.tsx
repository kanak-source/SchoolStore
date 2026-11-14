import { Suspense } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import CategorySection from "@/components/CategorySection";
import SchoolSection from "@/components/SchoolSection";
import FeaturedProducts from "@/components/FeaturedProducts";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <HeroSection />
        <CategorySection />
        <Suspense
  fallback={
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        <p className="text-gray-600">Loading products...</p>
      </div>
    </section>
  }
>
  <FeaturedProducts />
</Suspense>
        <SchoolSection />
      </main>
    </>
  );
}