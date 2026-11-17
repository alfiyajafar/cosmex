
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Search, Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type SearchBarProps = {
  className?: string;
};

type Product = {
  id: string;
  name: string;
  slug: string;
  image_url: string | null;
};

export default function SearchBar({
  className = "",
}: SearchBarProps) {
  const router = useRouter();

  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const searchTerm = query.trim();

    if (!searchTerm) {
      setResults([]);
      setLoading(false);
      return;
    }

    const timer = setTimeout(async () => {
      setLoading(true);

      const supabase = createClient();

      const { data, error } = await supabase
        .from("products")
        .select("id, name, slug, image_url")
        .eq("is_active", true)
        .or(
          `name.ilike.%${searchTerm}%,description.ilike.%${searchTerm}%`
        )
        .limit(6);

      if (!error) {
        setResults(data || []);
      } else {
        setResults([]);
      }

      setLoading(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (results.length > 0) {
      router.push(`/product/${results[0].slug}`);
      setQuery("");
      setIsOpen(false);
    }
  }

  return (
    <div className={`relative w-full min-w-0 ${className}`}>
      <form onSubmit={handleSubmit} className="relative">
        <Search
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          type="search"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          placeholder="Search products..."
          aria-label="Search products"
          aria-expanded={isOpen && query.trim().length > 0}
          className="w-full min-w-0 rounded-full border border-[#d8c7a1] bg-white/90 py-3 pl-11 pr-5 text-sm outline-none transition-all duration-300 placeholder:text-gray-400 focus:border-[#b58a3c] focus:ring-2 focus:ring-[#d8c7a1]/40"
        />
      </form>

      {isOpen && query.trim().length > 0 && (
        <>
          <button
            type="button"
            aria-label="Close search results"
            className="fixed inset-0 z-40 cursor-default"
            onClick={() => setIsOpen(false)}
          />

          <div className="absolute left-0 right-0 top-full z-50 mt-3 max-h-[360px] overflow-y-auto rounded-xl border border-[#e5dccb] bg-white p-2 shadow-xl">
            {loading ? (
              <div className="flex items-center justify-center gap-2 py-6 text-sm text-gray-500">
                <Loader2 size={17} className="animate-spin" />
                Searching...
              </div>
            ) : results.length > 0 ? (
              <div>
                {results.map((product) => (
                  <Link
                    key={product.id}
                    href={`/product/${product.slug}`}
                    onClick={() => {
                      setQuery("");
                      setIsOpen(false);
                    }}
                    className="flex items-center gap-3 rounded-lg p-2 transition hover:bg-[#f8f5ef]"
                  >
                    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-md bg-[#eee8dc]">
                      {product.image_url && (
                        <Image
                          src={product.image_url}
                          alt={product.name}
                          fill
                          sizes="48px"
                          className="object-cover"
                        />
                      )}
                    </div>

                    <span className="text-sm text-[#171512]">
                      {product.name}
                    </span>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="py-6 text-center text-sm text-gray-500">
                No products found.
              </p>
            )}
          </div>
        </>
      )}
    </div>
  );
}
