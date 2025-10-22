import FeaturedProperties from "@/components/ui/FeaturedProperties";
import Hero from "@/components/ui/Hero";
import HowItWorks from "@/components/ui/HowItWorks";
import PopularLocations from "@/components/ui/PopularLocations";
import PropertyCategories from "@/components/ui/PropertyCategories";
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
    </div>
  );
};
export default HomePage;
