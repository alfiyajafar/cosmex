import Navbar from "@/components/navbar/navbar";
import AboutSection from "@/components/AboutSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import BrandPartners from "@/components/BrandPartners";
import MissionVision from "@/components/MissionVision";
import Footer from "@/components/Footer";

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main>
        <AboutSection />
        <WhyChooseUs />
        <BrandPartners />
        <MissionVision />
      </main>

      <Footer />
    </>
  );
}