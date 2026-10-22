"use client";

import { Search } from "lucide-react";

export default function SearchBar() {
  return (
    <div className="relative hidden lg:flex w-[260px]">
      <Search
        size={18}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
      />

      <input
        type="text"
        placeholder="Search products..."
        className="
          w-full
          rounded-full
          border
          border-[#d8c7a1]
          bg-white/90
          py-3
          pl-11
          pr-5
          text-sm
          outline-none
          transition-all
          duration-300
          placeholder:text-gray-400
          focus:border-[#b58a3c]
          focus:ring-2
          focus:ring-[#d8c7a1]/40
        "
      />
    </div>
  );
}