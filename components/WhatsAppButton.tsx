
"use client";

import Image from "next/image";

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/971558492161"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with COSMEX on WhatsApp"
      className="whatsapp-float fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-lg transition-transform duration-300 hover:scale-110"
    >
      <span className="whatsapp-ripple" />
      <Image
        src="/images/whatsapp6.png"
        alt="WhatsApp"
        width={48}
        height={48}
        className="relative z-10"
      />
    </a>
  );
}
