import Navbar from "@/components/navbar/navbar";
import FeaturedProducts from "@/components/FeaturedProducts";
import ProductCategories from "@/components/ProductCategories";
import AboutSection from "@/components/AboutSection";
import BrandPartners from "@/components/BrandPartners";
import ConsultationCTA from "@/components/ConsultationCTA";
import WhyChooseUs from "@/components/WhyChooseUs";
import MissionVision from "@/components/MissionVision";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <FeaturedProducts />

        <ProductCategories />
        <AboutSection />
        <BrandPartners />
        <ConsultationCTA />
        <WhyChooseUs />
        <MissionVision />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}