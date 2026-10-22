import {
  Globe,
  ShieldCheck,
  Handshake,
  Truck,
} from "lucide-react";

const features = [
  {
    icon: Globe,
    title: "Global Sourcing",
    text: "Carefully selected international brands and premium products.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Assured",
    text: "Every product meets our standards for safety and excellence.",
  },
  {
    icon: Handshake,
    title: "Trusted Partnerships",
    text: "Long-term relationships with reliable suppliers worldwide.",
  },
  {
    icon: Truck,
    title: "Reliable Distribution",
    text: "Efficient delivery with dependable customer support.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-[#171512] py-12 md:py-14 text-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">

        {/* Heading */}
        <div className="mb-10">
          <p className="text-xs uppercase tracking-[0.35em] text-[#d5b77b]">
            Why Choose COSMEX
          </p>

          <h2 className="mt-3 text-4xl font-light tracking-tight md:text-5xl">
            Excellence in Every Detail
          </h2>
        </div>

        {/* Features */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-3xl border border-white/10 bg-white/5 p-7 transition duration-300 hover:-translate-y-2 hover:bg-[#25211d]"
              >
                <Icon
                  size={38}
                  className="mb-5 text-[#d5b77b]"
                />

                <h3 className="mb-3 text-xl font-normal">
                  {item.title}
                </h3>

                <p className="leading-7 text-white/70">
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}