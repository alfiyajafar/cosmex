
import Link from "next/link";
import Image from "next/image";

export default function Logo() {
  return (
    <Link
      href="/"
      className="-ml-4 flex shrink-0 items-center gap-3 leading-none"
    >
      <Image
        src="/images/cosmex-logo.jpeg"
        alt="COSMEX Logo"
        width={65}
        height={65}
        className="h-13 w-14 shrink-0 object-contain"
      />

      <div className="flex flex-col items-start">
        <h1 className="whitespace-nowrap text-3xl font-semibold tracking-[0.22em] text-[#171512]">
          COSMEX
        </h1>

        <p className="mt-1.5 whitespace-nowrap text-[12px] uppercase tracking-[0.3em] text-[#b58a3c]">
          General Trading
        </p>
      </div>
    </Link>
  );
}
