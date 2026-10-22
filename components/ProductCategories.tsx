import Image from "next/image";
import Link from "next/link";

const categories = [
  {
    id: 1,
    name: "Health & Beauty",
    description: "Explore our selection of health and beauty essentials.",
    image: "/categories/health-beauty-1.jpg",
    slug: "health-beauty",
  },
  {
    id: 2,
    name: "Hair Care",
    description:
      "Discover products selected for healthier, beautifully cared-for hair.",
    image: "/categories/hair-care-1.jpg",
    slug: "hair-care",
  },
  {
    id: 3,
    name: "Skin Care",
    description:
      "Discover skincare essentials selected for a refined everyday routine.",
    image: "/categories/skin-care-1.jpg",
    slug: "skin-care",
  },
  {
    id: 4,
    name: "Personal Care",
    description:
      "Explore thoughtfully selected products for everyday personal care.",
    image: "/categories/personal-care-2.jpg",
    slug: "personal-care",
  },
  {
    id: 5,
    name: "Fragrances",
    description:
      "Explore distinctive fragrances selected to complement every occasion.",
    image: "/categories/fragrances-1.jpg",
    slug: "fragrances",
  },
];

export default function ProductCategories() {
  return (
    <section className="bg-[#f8f5ef] pt-16 pb-8 md:pt-18 md:pb-8">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">

        {/* Heading */}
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

        {/* Horizontal category collection */}
        <div className="category-scroll flex gap-4 overflow-x-auto pb-1">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/category/${category.slug}`}
              className="group w-[62vw] shrink-0 sm:w-[270px] lg:w-[250px]"
            >
              {/* Image */}
              <div className="relative aspect-[4/5] overflow-hidden bg-[#eee8dc]">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />

                {/* Image gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />

                {/* Number */}
                <span className="absolute left-4 top-4 text-xs tracking-[0.25em] text-white/80">
                  {String(category.id).padStart(2, "0")}
                </span>

                {/* Floating arrow */}
                <div className="absolute bottom-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-base text-[#171512] backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:bg-[#171512] group-hover:text-white">
                  →
                </div>

                {/* Name */}
                <div className="absolute bottom-4 left-4 right-16">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-white/70">
                    COSMEX
                  </p>

                  <h3 className="mt-1 text-xl font-light text-white">
                    {category.name}
                  </h3>
                </div>
              </div>

              {/* Description */}
              <p className="mt-4 pr-3 text-xs leading-5 text-[#302d28]/60">
                {category.description}
              </p>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}