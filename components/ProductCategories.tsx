
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

type Category = {
  id: number | string;
  name: string;
  slug: string;
  image_url: string | null;
  is_active: boolean;
};

const fallbackCategories = [
  {
    name: "Health & Beauty",
    description: "Explore our selection of health and beauty essentials.",
    image: "/categories/health-beauty-1.jpg",
    slug: "health-beauty",
  },
  {
    name: "Hair Care",
    description:
      "Discover products selected for healthier, beautifully cared-for hair.",
    image: "/categories/hair-care-1.jpg",
    slug: "hair-care",
  },
  {
    name: "Skin Care",
    description:
      "Discover skincare essentials selected for a refined everyday routine.",
    image: "/categories/skin-care-1.jpg",
    slug: "skin-care",
  },
  {
    name: "Personal Care",
    description:
      "Explore thoughtfully selected products for everyday personal care.",
    image: "/categories/personal-care-2.jpg",
    slug: "personal-care",
  },
  {
    name: "Fragrances",
    description:
      "Explore distinctive fragrances selected to complement every occasion.",
    image: "/categories/fragrances-1.jpg",
    slug: "fragrances",
  },
];

export default function ProductCategories() {
  const [categories, setCategories] =
    useState<(Category & { description: string; fallbackImage: string })[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const supabase = createClient();
    let mounted = true;

    async function loadCategories() {
      const { data, error } = await supabase
        .from("categories")
        .select("id, name, slug, image_url, is_active")
        .eq("is_active", true)
        .order("name");

      if (!mounted) return;

      if (error) {
        setError("Categories are temporarily unavailable.");
        setLoading(false);
        return;
      }

      const databaseCategories = (data ?? []) as Category[];

      const mapped = databaseCategories.map((category) => {
        const fallback = fallbackCategories.find(
          (item) => item.slug === category.slug
        );

        return {
          ...category,
          description:
            fallback?.description ??
            `Explore our ${category.name.toLowerCase()} collection.`,
          fallbackImage: fallback?.image ?? "/categories/health-beauty-1.jpg",
        };
      });

      // Keep the original category cards visible until categories
      // have been added to Supabase.
      if (mapped.length > 0) {
        setCategories(mapped);
      } else {
        setCategories(
          fallbackCategories.map((category, index) => ({
            id: `fallback-${index}`,
            name: category.name,
            slug: category.slug,
            image_url: null,
            is_active: true,
            description: category.description,
            fallbackImage: category.image,
          }))
        );
      }

      setLoading(false);
    }

    void loadCategories();

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <section className="bg-[#f8f5ef] pt-16 pb-8 md:pt-18 md:pb-8">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <p className="mb-2 text-xs uppercase tracking-[0.35em] text-[#a8864a]">
              Product Categories
            </p>
            <h2 className="text-3xl font-light tracking-tight text-[#171512] md:text-4xl">
              Explore Your Care
            </h2>
          </div>

          <p className="hidden text-xs uppercase tracking-[0.2em] text-[#302d28]/50 md:block">
            Scroll to explore →
          </p>
        </div>

        {loading ? (
          <p className="py-8 text-sm text-[#302d28]/60">
            Loading categories...
          </p>
        ) : error ? (
          <p role="status" className="py-8 text-sm text-[#302d28]/60">
            {error}
          </p>
        ) : (
          <div className="category-scroll flex gap-4 overflow-x-auto pb-1">
            {categories.map((category, index) => (
              <Link
                key={category.id}
                href={`/category/${category.slug}`}
                className="group w-[62vw] shrink-0 sm:w-[270px] lg:w-[250px]"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-[#eee8dc]">
                  <Image
                    src={category.image_url || category.fallbackImage}
                    alt={category.name}
                    fill
                    sizes="(max-width: 640px) 62vw, (max-width: 1024px) 270px, 250px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />

                  <span className="absolute left-4 top-4 text-xs tracking-[0.25em] text-white/80">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="absolute bottom-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-base text-[#171512] backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:bg-[#171512] group-hover:text-white">
                    →
                  </div>

                  <div className="absolute bottom-4 left-4 right-16">
                    <p className="text-[10px] uppercase tracking-[0.22em] text-white/70">
                      COSMEX
                    </p>
                    <h3 className="mt-1 text-xl font-light text-white">
                      {category.name}
                    </h3>
                  </div>
                </div>

                <p className="mt-4 pr-3 text-xs leading-5 text-[#302d28]/60">
                  {category.description}
                </p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
