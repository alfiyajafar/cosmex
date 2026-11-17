"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const products = [
  {
    id: 1,
    name: "Everyday Beauty Essentials",
    category: "Health & Beauty",
    description:
      "A thoughtfully selected collection of beauty essentials designed to complement your everyday routine.",
    image: "/products/product-1.png",
    
  },
  {
    id: 2,
    name: "Luxury Fragrances",
    category: "Fragrance",
    description:
      "Discover captivating fragrances crafted to leave a lasting impression. Explore our curated selection of premium perfumes, blending elegance, sophistication and distinctive scents for every occasion.",
    image: "/products/product-2.png",
  },
  {
    id: 3,
    name: "Personal Care",
    category: "Personal Care",
    description:
      "Elevate your daily routine with quality personal care products selected by COSMEX General Trading.",
    image: "/products/product-12.png",
  },
];

export default function FeaturedProducts() {
  const [currentProduct, setCurrentProduct] = useState(0);

  const nextProduct = () => {
    setCurrentProduct((current) => (current + 1) % products.length);
  };

  const previousProduct = () => {
    setCurrentProduct(
      (current) => (current - 1 + products.length) % products.length
    );
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentProduct((current) => (current + 1) % products.length);
    }, 6000);

    return () => clearInterval(timer);
  }, []);

  const product = products[currentProduct];

  return (
    <section className="group relative h-[78vh] min-h-[600px] w-full overflow-hidden">
      {/* Background image */}
      <Image
        key={product.id}
        src={product.image}
        alt={product.name}
        fill
        priority
        className="object-cover transition-opacity duration-700"
        sizes="100vw"
      />

      {/* Dark gradient so text stays readable */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/20 to-transparent" />

      {/* Slight bottom gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

      {/* Product information */}
      <div className="relative z-10 mx-auto flex h-full max-w-7xl items-end px-10 pb-16 lg:px-16 lg:pb-20">
        <div
          key={product.id}
          className="max-w-3xl animate-hero-content text-white"
        >
          {/* Category */}
          <p className="mb-5 text-xs uppercase tracking-[0.35em] text-[#d5b77b] md:text-sm">
            {product.category}
          </p>

          {/* Product title */}
          <h1 className="text-5xl font-light leading-[1.05] tracking-tight md:text-7xl">
            {product.name}
          </h1>

          {/* Description */}
          <p className="mt-7 max-w-xl text-base leading-7 text-white/80 md:text-lg md:leading-8">
            {product.description}
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/products"
              className="rounded-full bg-[#d5b77b] px-7 py-3 text-sm font-medium text-white transition-all duration-300 hover:bg-white hover:text-[#171512]"
            >
              Explore Collection
            </Link>

            <Link
              href="/products"
              className="rounded-full border border-white/70 px-7 py-3 text-sm font-medium text-white transition-all duration-300 hover:bg-white hover:text-[#171512]"
            >
              View Product
            </Link>
          </div>
        </div>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-8 left-10 z-20 flex items-center gap-3 lg:left-16">
        {products.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentProduct(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`h-[2px] transition-all duration-300 ${
              currentProduct === index
                ? "w-12 bg-[#d5b77b]"
                : "w-7 bg-white/40 hover:bg-white/70"
            }`}
          />
        ))}
      </div>

      {/* Previous arrow */}
      <button
        onClick={previousProduct}
        aria-label="Previous product"
        className="absolute left-6 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/25 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100 hover:scale-110 hover:bg-white hover:text-black lg:left-3"
      >
        <span className="text-xl transition-transform duration-300 hover:-translate-x-0.5">
          ←
        </span>
      </button>

      {/* Next arrow */}
      <button
        onClick={nextProduct}
        aria-label="Next product"
        className="absolute right-6 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/25 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100 hover:scale-110 hover:bg-white hover:text-black lg:right-3"
      >
        <span className="text-xl transition-transform duration-300 hover:translate-x-0.5">
          →
        </span>
      </button>
    </section>
  );
}