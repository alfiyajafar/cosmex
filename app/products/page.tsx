import Navbar from "@/components/navbar/navbar";
import ProductCategories from "@/components/ProductCategories";
import Footer from "@/components/Footer";

export default function ProductsPage() {
  return (
    <>
      <Navbar />

      <main>
        <ProductCategories />
      </main>

      <Footer />
    </>
  );
}