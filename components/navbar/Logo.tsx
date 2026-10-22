import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" className="leading-none">
      <h1 className="text-3xl font-semibold tracking-[0.22em] text-[#171512]">
        COSMEX
      </h1>

      <p className="mt-2 text-xs uppercase tracking-[0.45em] text-[#b58a3c]">
        General Trading
      </p>
    </Link>
  );
}