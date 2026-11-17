
"use client";

import { useEffect, useState } from "react";
import { Search, X } from "lucide-react";

import Logo from "./Logo";
import SearchBar from "./SearchBar";
import NavLinks from "./NavLinks";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-[#f8f5ef]/95 shadow-sm backdrop-blur-md"
          : "bg-[#f8f5ef]"
      }`}
    >
      {/* Main Navbar */}
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-2 px-3 py-3 sm:px-5 sm:py-4 lg:grid lg:grid-cols-[220px_minmax(0,1fr)_260px] lg:gap-7 lg:px-8">

        {/* Logo */}
        <div className="min-w-0">
          <Logo />
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden items-center justify-end gap-10 whitespace-nowrap lg:flex xl:gap-7">
          <NavLinks />
        </nav>

        {/* Right Side */}
        <div className="flex shrink-0 items-center justify-end gap-1 sm:gap-2">

          {/* Desktop Search */}
          <div className="hidden min-w-0 lg:block">
            <SearchBar className="w-[240px] xl:w-[260px]" />
          </div>

          {/* Mobile Search Toggle */}
          <button
            type="button"
            aria-label={mobileSearchOpen ? "Close search" : "Open search"}
            aria-expanded={mobileSearchOpen}
            onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[#171512] transition hover:bg-black/5 sm:h-10 sm:w-10 lg:hidden"
          >
            {mobileSearchOpen ? (
              <X size={21} strokeWidth={1.8} />
            ) : (
              <Search size={21} strokeWidth={1.8} />
            )}
          </button>

          {/* Mobile Hamburger */}
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#171512] text-[#171512] transition hover:bg-[#171512] hover:text-white sm:h-10 sm:w-10 lg:hidden"
          >
            {menuOpen ? (
              <X size={20} strokeWidth={1.8} />
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.8}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 7h16M4 12h16M4 17h16"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Search Expansion */}
      {mobileSearchOpen && (
        <div className="border-t border-black/10 bg-[#f8f5ef] px-4 py-3 sm:px-5 lg:hidden">
          <SearchBar />
        </div>
      )}

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="border-t border-black/10 bg-[#f8f5ef] lg:hidden">
          <nav
            className="flex flex-col px-5 py-4"
            onClick={() => setMenuOpen(false)}
          >
            <NavLinks />
          </nav>
        </div>
      )}
    </header>
  );
}
