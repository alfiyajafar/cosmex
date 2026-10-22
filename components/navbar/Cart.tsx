"use client";

import { ShoppingBag } from "lucide-react";

export default function Cart() {
  return (
    <button
      className="
      relative
      rounded-full
      p-3
      transition
      hover:bg-[#f5efe3]
      "
    >
      <ShoppingBag size={22} strokeWidth={1.8} />

      <span
        className="
        absolute
        -right-1
        -top-1
        flex
        h-5
        w-5
        items-center
        justify-center
        rounded-full
        bg-[#b58a3c]
        text-[11px]
        text-white
        "
      >
        0
      </span>
    </button>
  );
}