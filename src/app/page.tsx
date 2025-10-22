import CTASection from "@/components/CTASection";
import FeaturedProperties from "@/components/ui/FeaturedProperties";
import Hero from "@/components/ui/Hero";
import HowItWorks from "@/components/ui/HowItWorks";
import PopularLocations from "@/components/ui/PopularLocations";
import PropertyCategories from "@/components/ui/PropertyCategories";
import Testimonials from "@/components/ui/Testimonials";
import WhyChooseUs from "@/components/ui/WhyChooseUs";

const HomePage = () => {
  return (
    <div>
      <Hero />
      <FeaturedProperties />
      <HowItWorks />
      <PropertyCategories />
      <PopularLocations />
      <WhyChooseUs />
      <Testimonials />
      <CTASection />
    </div>
  );
};
export default HomePage;
