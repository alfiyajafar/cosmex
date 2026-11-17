
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Navbar from "@/components/navbar/navbar";
import Footer from "@/components/Footer";
import { createClient } from "@/lib/supabase/client";
import { X, ChevronRight } from "lucide-react";

type Product = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  price: number | null;
  image_url: string | null;
  stock: number;
};

export default function ProductDetailsPage() {
  const params = useParams();
  const slug = params.slug as string;

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showDescription, setShowDescription] = useState(false);

  useEffect(() => {
    const supabase = createClient();
    let mounted = true;

    async function loadProduct() {
      setLoading(true);
      setError("");

      const { data, error: queryError } = await supabase
        .from("products")
        .select("id, name, slug, description, price, image_url, stock")
        .eq("slug", slug)
        .eq("is_active", true)
        .maybeSingle();

      if (!mounted) return;

      if (queryError || !data) {
        setError("This product could not be found.");
      } else {
        setProduct(data as Product);
      }

      setLoading(false);
    }

    void loadProduct();

    return () => {
      mounted = false;
    };
  }, [slug]);

  useEffect(() => {
    if (!showDescription) return;

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setShowDescription(false);
    }

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [showDescription]);

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#f8f5ef] px-6 pt-6 pb-16 lg:px-10 lg:pt-8">
        <div className="mx-auto max-w-7xl">
          {loading ? (
            <p className="py-32 text-center text-sm text-gray-500">
              Loading product...
            </p>
          ) : error || !product ? (
            <div className="py-32 text-center">
              <h1 className="text-3xl font-light text-[#171512]">
                Product not found
              </h1>
              <p className="mt-3 text-sm text-gray-500">
                {error || "This product is currently unavailable."}
              </p>
            </div>
          ) : (
            <div className="grid items-start gap-8 md:grid-cols-2 md:gap-12 lg:gap-16">
              {/* Product Image */}
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#eee8dc]">
                {product.image_url ? (
                  <Image
                    src={product.image_url}
                    alt={product.name}
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-sm text-gray-400">
                    Image coming soon
                  </div>
                )}

                {product.stock <= 0 && (
                  <span className="absolute left-4 top-4 bg-white/90 px-4 py-2 text-xs uppercase tracking-wider text-gray-600">
                    Out of stock
                  </span>
                )}
              </div>

              {/* Product Information */}
              <div className="flex flex-col py-2">
                <p className="text-xs uppercase tracking-[0.35em] text-[#a8864a]">
                  COSMEX COLLECTION
                </p>

                <h1 className="mt-4 text-3xl font-light tracking-tight text-[#171512] md:text-5xl">
                  {product.name}
                </h1>

                <div className="mt-6 h-px w-full bg-[#ded5c7]" />

                <div className="mt-6">
                  <p className="text-xs uppercase tracking-[0.2em] text-gray-500">
                    Price
                  </p>

                  <p className="mt-2 text-2xl font-medium text-[#98702f]">
                    {product.price !== null
                      ? `AED ${Number(product.price).toFixed(2)}`
                      : "Price unavailable"}
                  </p>
                </div>

                {/* Description Preview */}
                <div className="mt-8">
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-sm text-[#302d28]">
                      Description
                    </p>

                    <button
                      type="button"
                      onClick={() => setShowDescription(true)}
                      className="flex shrink-0 items-center gap-1 text-sm text-gray-500 underline underline-offset-4 transition hover:text-[#98702f]"
                    >
                      See more
                      <ChevronRight size={16} />
                    </button>
                  </div>

                  <p className="mt-4 line-clamp-3 whitespace-pre-line text-sm leading-6 text-[#302d28]/65">
                    {product.description || "Product details coming soon."}
                  </p>
                </div>

                <div className="mt-7 border-t border-[#ded5c7] pt-5">
                  <p className="text-sm text-[#302d28]/70">
                    {product.stock > 0
                      ? "Available"
                      : "Currently unavailable"}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />

      {/* Full Description Modal */}
      {showDescription && product && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/45 px-3 py-4 backdrop-blur-[2px] sm:px-6"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setShowDescription(false);
            }
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="description-title"
            className="relative flex max-h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl bg-white shadow-2xl"
          >
            {/* Modal Header */}
            <div className="flex shrink-0 items-center justify-between border-b border-gray-200 px-6 py-5 sm:px-10">
              <h2
                id="description-title"
                className="text-base font-medium text-[#171512]"
              >
                Product Description
              </h2>

              <button
                type="button"
                onClick={() => setShowDescription(false)}
                aria-label="Close description"
                className="rounded-full p-2 text-gray-500 transition hover:bg-gray-100 hover:text-black"
              >
                <X size={23} strokeWidth={1.5} />
              </button>
            </div>

            {/* Full Description */}
            <div className="overflow-y-auto px-6 py-8 sm:px-10 sm:py-10">
              <p className="whitespace-pre-line text-sm leading-7 text-[#302d28]/80 sm:text-base sm:leading-8">
                {product.description || "Product details coming soon."}
              </p>
            </div>

            <div className="shrink-0 border-t border-gray-200 px-6 py-3 sm:px-10">
              <p className="text-xs uppercase tracking-[0.2em] text-gray-400">
                COSMEX GENERAL TRADING
              </p>
            </div>
          </section>
        </div>
      )}
    </>
  );
}
