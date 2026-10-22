import Image from "next/image";

const brands = [
  {
    name: "Aspire Life",
    logo: "/brands/aspire-new4.png",
  },
  {
    name: "Skin Essence",
    logo: "/brands/skin-essence-new1.png",
  },
  {
    name: "Glow Root",
    logo: "/brands/glow-root-new1.png",
  },
  {
    name: "COSMEX",
    logo: "/brands/cosmex-new1.png",
  },
];

export default function BrandPartners() {
  return (
    <section className="bg-[#faf8f4] pt-12 pb-20 md:pt-14 md:pb-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">

        {/* Heading */}
        <p className="mb-3 text-xs uppercase tracking-[0.35em] text-[#b48b4e]">
          Trusted Brands
        </p>

        <h2 className="mb-14 text-5xl font-light text-[#171512]">
          Our Premium Partners
        </h2>

        {/* Brands */}
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-4">
          {brands.map((brand) => (
            <div key={brand.name} className="group">

              {/* Logo Card */}
              <div className="flex h-40 items-center justify-center rounded-3xl border border-[#ebe4d8] bg-white transition duration-300 group-hover:-translate-y-2 group-hover:shadow-xl">
                <Image
                  src={brand.logo}
                  alt={brand.name}
                  width={170}
                  height={70}
                  className="object-contain"
                />
              </div>

              {/* Brand Name */}
              <p className="mt-4 text-center text-base font-medium tracking-wide text-[#171512]">
                {brand.name}
              </p>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}