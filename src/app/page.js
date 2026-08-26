import HeroSection from "@/components/HeroSection";
import TrustStrip from "@/components/TrustStrip";
import CategoryHighlights from "@/components/CategoryHighlights";
import WhyJeron from "@/components/WhyJeron";
import FeaturedProducts from "@/components/FeaturedProducts";
import CTABanner from "@/components/CTABanner";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustStrip />
      <CategoryHighlights />
      <WhyJeron />
      <FeaturedProducts />
      <CTABanner />
    </>
  );
}
