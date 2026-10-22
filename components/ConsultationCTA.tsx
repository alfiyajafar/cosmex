"use client";

import Image from "next/image";
import { useState } from "react";

export default function ConsultationSection() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Consultation Section */}
      <section id="consultation" className="bg-[#f8f6f2] py-10 md:py-12">
        <div className="mx-auto grid max-w-7xl items-stretch gap-10 px-6 lg:grid-cols-2 lg:px-10">

          {/* Left - Consultation Content */}
          <div className="flex flex-col justify-center">

            <p className="mb-5 text-xs uppercase tracking-[0.35em] text-[#b48b4e] md:text-sm">
              Consultation
            </p>

            <h2 className="max-w-xl text-5xl font-light leading-[1.05] tracking-tight text-[#171512] md:text-6xl">
              Need Product
              <br />
              Consultation?
            </h2>

            <div className="mt-8 max-w-xl space-y-6 text-lg leading-8 text-[#5f5b55]">
              <p>
                Looking for premium health, beauty, skincare, haircare or
                personal care products?
              </p>

              <p>
                Our consultant will help you identify the right products and
                brands that best suit your business requirements.
              </p>
            </div>

            {/* Request Consultation */}
            <div className="mt-10">
              <button
                onClick={() => setIsOpen(true)}
                className="group inline-flex items-center gap-3 border-b border-[#b48b4e] pb-3 text-sm uppercase tracking-[0.2em] text-[#171512] transition-all duration-300 hover:gap-5"
              >
                Request Consultation
                <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </button>
            </div>
          </div>

          {/* Right - Consultant */}
          <div className="relative min-h-[500px] overflow-hidden rounded-[30px]">

            <Image
              src="/consultation/consultant1.jpg"
              alt="COSMEX Product Consultant"
              fill
              className="object-cover"
            />

            {/* Image gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

            {/* Consultant Information Card */}
            <div className="absolute bottom-6 left-6 w-[220px] max-w-[calc(100%-3rem)] rounded-[28px] bg-white/95 p-6 shadow-xl backdrop-blur-sm">

              <p className="text-xs uppercase tracking-[0.3em] text-[#b48b4e]">
                Product Consultant
              </p>

              <h3 className="mt-4 text-2xl font-normal text-[#171512]">
                Dr Anziya Jafar
              </h3>

              <p className="mt-4 text-base leading-7 text-[#5f5b55]">
                Ayurvedic Physician
                <br />
                BAMS
              </p>

            </div>
          </div>

        </div>
      </section>

      {/* Consultation Popup */}
      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 px-5 backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        >

          {/* Popup */}
          <div
            className="relative w-full max-w-md rounded-[30px] bg-[#faf8f4] px-8 py-10 text-center shadow-2xl md:px-12 md:py-12"
            onClick={(e) => e.stopPropagation()}
          >

            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close consultation popup"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full text-xl text-[#171512]/60 transition hover:bg-[#171512] hover:text-white"
            >
              ×
            </button>

            {/* Small Label */}
            <p className="text-xs uppercase tracking-[0.3em] text-[#b48b4e]">
              Consultation
            </p>

            {/* Main Heading */}
            <h2 className="mt-5 text-3xl font-light tracking-tight text-[#171512] md:text-4xl">
              Find Your Right Product
            </h2>

            {/* Subtitle */}
            <p className="mt-4 text-base leading-7 text-[#5f5b55]">
              Get your free consultation
            </p>

            {/* WhatsApp Button */}
            <a
              href="https://wa.me/919383419167"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 flex w-full items-center justify-center gap-3 rounded-full bg-[#b48b4e] px-8 py-5 text-sm uppercase tracking-[0.2em] text-[#171512] transition-all duration-300 hover:bg-[#a17a3f] hover:shadow-lg"
            >
              Chat on WhatsApp
              <span className="text-lg">→</span>
            </a>

          </div>
        </div>
      )}
    </>
  );
}