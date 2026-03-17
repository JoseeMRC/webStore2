import Hero from "@/components/home/Hero";
import TrustBar from "@/components/home/TrustBar";
import CollectionGrid from "@/components/home/CollectionGrid";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import PromoSection from "@/components/home/PromoSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <CollectionGrid />
      <FeaturedProducts />
      <PromoSection />
    </>
  );
}
