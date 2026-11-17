
import Link from "next/link";
import Image from "next/image";

export default function Logo() {
  return (
    <Link
      href="/"
      aria-label="COSMEX General Trading home"
      className="flex min-w-0 shrink items-center gap-2 leading-none sm:gap-3"
    >
      <Image
        src="/images/cosmex-logo.jpeg"
        alt="COSMEX Logo"
        width={65}
        height={65}
        className="h-11 w-11 shrink-0 object-contain sm:h-12 sm:w-12 lg:h-14 lg:w-14"
      />

      <div className="flex min-w-0 flex-col items-start">
        <h1 className="whitespace-nowrap text-[21px] font-semibold tracking-[0.15em] text-[#171512] sm:text-2xl sm:tracking-[0.18em] lg:text-3xl lg:tracking-[0.22em]">
          COSMEX
        </h1>

        <p className="mt-1.5 whitespace-nowrap text-[9px] uppercase tracking-[0.19em] text-[#b58a3c] sm:text-[10px] sm:tracking-[0.24em] lg:text-xs lg:tracking-[0.3em]">
          General Trading
        </p>
      </div>
    </Link>
  );
}
