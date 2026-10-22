import Image from "next/image";

export default function AboutSection() {
  return (
    <section className="bg-[#f8f6f2] pt-16 pb-8 md:pt-18 md:pb-8">
      <div className="mx-auto grid max-w-7xl items-stretch gap-20 px-8 lg:grid-cols-2">

        {/* Left */}
        <div className="flex h-full flex-col justify-between">
          <div>
            <p className="mb-4 uppercase tracking-[0.35em] text-[#b58a3c]">
              ABOUT COSMEX
            </p>

            <h2 className="mt-4 text-5xl font-light leading-tight text-[#111] lg:text-6xl">
              Trusted quality.
              <br />
              Premium partnerships.
            </h2>

            <p className="mt-8 max-w-xl text-lg leading-8 text-gray-600">
              COSMEX General Trading supplies premium health,
              beauty, skincare, haircare and personal care products.

              We believe in quality, trust and long-term relationships
              with customers and international suppliers.
            </p>
          </div>

          {/* Button */}
          <div className="mt-10">
            <button className="rounded-full border border-black px-8 py-3 transition hover:bg-black hover:text-white">
              Learn More
            </button>
          </div>
        </div>

        {/* Right */}
        <div className="relative min-h-[550px] overflow-hidden rounded-[30px]">
          <Image
            src="/about/about.jpg"
            alt="About COSMEX"
            fill
            className="object-cover"
          />
        </div>

      </div>
    </section>
  );
}