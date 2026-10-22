import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#171512] text-white">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-10">

        {/* Main Footer */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div className="lg:col-span-2">

            <h2 className="text-4xl font-medium tracking-[0.18em]">
              COSMEX
            </h2>

            <p className="mt-3 text-xs uppercase tracking-[0.4em] text-[#d5b77b]">
              General Trading
            </p>

            <p className="mt-6 max-w-md text-base leading-7 text-white/60">
              Connecting businesses with premium health, beauty,
              skincare, haircare and personal care products through
              trusted international partnerships.
            </p>

          </div>

          {/* Explore */}
          <div>

            <p className="text-xs uppercase tracking-[0.3em] text-[#d5b77b]">
              Explore
            </p>

            <div className="mt-5 flex flex-col gap-3 text-sm text-white/70">

              <Link
                href="/"
                className="transition hover:text-white"
              >
                Home
              </Link>

              <Link
                href="/about"
                className="transition hover:text-white"
              >
                About
              </Link>

              <Link
                href="/products"
                className="transition hover:text-white"
              >
                Products
              </Link>

              <Link
                href="/#consultation"
                className="transition hover:text-white"
              >
                Consultation
              </Link>

              <Link
                href="/#contact"
                className="transition hover:text-white"
              >
                Contact
              </Link>

            </div>

          </div>

          {/* Connect */}
          <div>

            <p className="text-xs uppercase tracking-[0.3em] text-[#d5b77b]">
              Connect
            </p>

            <div className="mt-5 flex flex-col gap-3 text-sm text-white/70">

              <span>Instagram</span>
              <span>LinkedIn</span>
              <span>Facebook</span>
              <span>WhatsApp</span>

            </div>

          </div>

        </div>

        {/* Bottom */}
        <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-white/40 md:flex-row md:items-center md:justify-between">

          <p>
            © {new Date().getFullYear()} COSMEX General Trading.
            All rights reserved.
          </p>

          <div className="flex gap-6">

            <span className="cursor-pointer transition hover:text-white/70">
              Privacy Policy
            </span>

            <span className="cursor-pointer transition hover:text-white/70">
              Terms & Conditions
            </span>

          </div>

        </div>

      </div>
    </footer>
  );
}