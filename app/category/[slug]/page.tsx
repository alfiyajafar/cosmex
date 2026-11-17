
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Navbar from "@/components/navbar/navbar";
import Footer from "@/components/Footer";
import { createClient } from "@/lib/supabase/client";

type Category = {
  id: string;
  name: string;
  slug: string;
  image_url: string | null;
};

type Product = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  price: number | null;
  image_url: string | null;
  stock: number;
};

export default function CategoryPage() {
  const params = useParams();
  const slug = params.slug as string;

  const [category, setCategory] = useState<Category | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const supabase = createClient();
    let mounted = true;

    async function loadCategory() {
      setLoading(true);
      setError("");

      const { data: categoryData, error: categoryError } = await supabase
        .from("categories")
        .select("id, name, slug, image_url")
        .eq("slug", slug)
        .eq("is_active", true)
        .maybeSingle();

      if (!mounted) return;

      if (categoryError || !categoryData) {
        setError("This category could not be found.");
        setLoading(false);
        return;
      }

      setCategory(categoryData as Category);

      const { data: productData, error: productError } = await supabase
        .from("products")
        .select("id, name, slug, description, price, image_url, stock")
        .eq("category_id", categoryData.id)
        .eq("is_active", true)
        .order("created_at", { ascending: false });

      if (!mounted) return;

      if (productError) {
        setError("Unable to load products. Please try again.");
      } else {
        setProducts((productData ?? []) as Product[]);
      }

      setLoading(false);
    }

    void loadCategory();

    return () => {
      mounted = false;
    };
  }, [slug]);

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#f8f5ef]">
        <section className="mx-auto max-w-7xl px-6 pt-3 pb-12 lg:px-10 md:pt-5">
          {loading ? (
            <p className="py-24 text-center text-sm text-gray-500">
              Loading products...
            </p>
          ) : error ? (
            <div className="py-24 text-center">
              <h1 className="text-3xl font-light text-[#171512]">
                Something went wrong
              </h1>
              <p className="mt-3 text-gray-500">{error}</p>
            </div>
          ) : category ? (
            <>
              <div className="mb-10">
                <p className="mb-3 text-xs uppercase tracking-[0.35em] text-[#a8864a]">
                  COSMEX COLLECTION
                </p>

                <h1 className="text-4xl font-light tracking-tight text-[#171512] md:text-5xl">
                  {category.name}
                </h1>

                <p className="mt-3 text-sm text-[#302d28]/60">
                  Explore our {category.name.toLowerCase()} collection.
                </p>

                <div className="mt-5 h-px w-full bg-[#ded5c7]" />

                <p className="mt-5 text-xs uppercase tracking-[0.2em] text-[#302d28]/50">
                  {products.length}{" "}
                  {products.length === 1 ? "PRODUCT" : "PRODUCTS"}
                </p>
              </div>

              {products.length === 0 ? (
                <div className="py-20 text-center">
                  <h2 className="text-2xl font-light text-[#171512]">
                    Products coming soon
                  </h2>
                  <p className="mt-3 text-sm text-gray-500">
                    We're updating this collection. Please check back soon.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-2 items-start gap-x-6 gap-y-12 sm:grid-cols-3 lg:grid-cols-4">
                  {products.map((product) => (
                    <article
                      key={product.id}
                      className="group w-full max-w-[280px]"
                    >
                      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#eee8dc]">
                        {product.image_url ? (
                          <Image
                            src={product.image_url}
                            alt={product.name}
                            fill
                            sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 280px"
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center text-sm text-gray-400">
                            Image coming soon
                          </div>
                        )}

                        {product.stock <= 0 && (
                          <span className="absolute left-3 top-3 bg-white/90 px-3 py-1 text-[10px] uppercase tracking-wider text-gray-600">
                            Out of stock
                          </span>
                        )}
                      </div>

                      <div className="pt-4">
                        <h2 className="text-base font-medium text-[#171512] md:text-lg">
                          {product.name}
                        </h2>

                        {product.description && (
                          <p className="mt-2 line-clamp-2 text-xs leading-5 text-[#302d28]/60">
                            {product.description}
                          </p>
                        )}

                        <p className="mt-3 text-sm font-medium text-[#98702f]">
                          {product.price !== null
                             ? `AED ${Number(product.price).toFixed(2)}`
                            : "Price unavailable"}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </>
          ) : null}
        </section>
      </main>

      <Footer />
    </>
  );
}
