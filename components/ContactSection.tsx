"use client";

import { useState } from "react";

export default function ContactSection() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <section id="contact" className="bg-[#f8f6f2] py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">

          {/* Heading */}
          <div className="max-w-2xl">
            <p className="mb-3 text-xs uppercase tracking-[0.35em] text-[#b58a3c]">
              GET IN TOUCH
            </p>

            <h2 className="text-5xl font-light leading-tight text-[#171512] md:text-6xl">
              Let's connect.
            </h2>

            <p className="mt-7 text-lg leading-8 text-[#555]">
              Whether you are looking for premium products,
              business partnerships or product consultation,
              we'd love to hear from you.
            </p>
          </div>

          {/* Contact Details */}
          <div className="mt-14 grid gap-6 md:grid-cols-3">

            {/* Address */}
            <div className="rounded-3xl border border-black/10 bg-white p-8">
              <p className="text-xs uppercase tracking-[0.25em] text-[#b58a3c]">
                Visit Us
              </p>

              <h3 className="mt-5 text-2xl font-light text-[#171512]">
                Address
              </h3>

              <p className="mt-4 text-base leading-7 text-[#555]">
                CWEP8253 Compass Building,
                <br />
                Al Shohada Road,
                <br />
                Al Hamra Industrial Zone-FZ,
                <br />
                Ras Al Khaimah,
                <br />
                United Arab Emirates
              </p>
            </div>

            {/* Phone */}
            <div className="rounded-3xl border border-black/10 bg-white p-8">
              <p className="text-xs uppercase tracking-[0.25em] text-[#b58a3c]">
                Call Us
              </p>

              <h3 className="mt-5 text-2xl font-light text-[#171512]">
                Phone
              </h3>

              <div className="mt-4 space-y-2 text-base text-[#555]">
                <p>+971 55 849 2161</p>
                <p>+971 58 277 4334</p>
              </div>
            </div>

            {/* Email */}
            <div className="rounded-3xl border border-black/10 bg-white p-8">
              <p className="text-xs uppercase tracking-[0.25em] text-[#b58a3c]">
                Email Us
              </p>

              <h3 className="mt-5 text-2xl font-light text-[#171512]">
                Email
              </h3>

              <p className="mt-4 break-all text-base text-[#555]">
                cosmexllc@outlook.com
              </p>
            </div>

          </div>

          {/* Bottom Row */}
          <div className="mt-8 flex flex-col items-start justify-between gap-6 border-t border-black/10 pt-6 md:flex-row md:items-center">

            <div>
              <p className="text-sm text-[#777]">
                Follow COSMEX
              </p>

              <div className="mt-2 flex gap-6 text-sm text-[#171512]">
                <span>Instagram</span>
                <span>LinkedIn</span>
                <span>Facebook</span>
              </div>
            </div>

            {/* Contact Us Button */}
            <button
              onClick={() => setIsOpen(true)}
              className="group inline-flex items-center gap-3 border-b border-[#b58a3c] pb-2 text-sm uppercase tracking-[0.2em] text-[#171512] transition hover:text-[#b58a3c]"
            >
              Contact Us

              <span className="transition-transform duration-300 group-hover:translate-x-2">
                →
              </span>
            </button>

          </div>

        </div>
      </section>

      {/* Contact Popup */}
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
              aria-label="Close contact popup"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full text-xl text-[#171512]/60 transition hover:bg-[#171512] hover:text-white"
            >
              ×
            </button>

            {/* Label */}
            <p className="text-xs uppercase tracking-[0.3em] text-[#b48b4e]">
              Contact Us
            </p>

            {/* Heading */}
            <h2 className="mt-5 text-3xl font-light tracking-tight text-[#171512] md:text-4xl">
              Let's connect
            </h2>

            {/* Subtitle */}
            <p className="mt-4 text-base leading-7 text-[#5f5b55]">
              We'd love to hear from you.
            </p>

            {/* WhatsApp Button */}
            <a
              href="https://wa.me/971558492161"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 flex w-full items-center justify-center gap-3 rounded-full bg-[#b48b4e] px-8 py-5 text-sm uppercase tracking-[0.2em] text-[#171512] transition-all duration-300 hover:bg-[#a17a3f] hover:shadow-lg"
            >
              Chat on WhatsApp
              <span className="text-lg">
                →
              </span>
            </a>

          </div>

        </div>
      )}
    </>
  );
}