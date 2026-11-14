import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import CategorySection from "@/components/CategorySection";
import SchoolSection from "@/components/SchoolSection";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <HeroSection />
        <CategorySection />
        <SchoolSection />
      </main>
    </>
  );
}