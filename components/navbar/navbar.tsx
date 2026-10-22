"use client";

import { useEffect, useState } from "react";

import Logo from "./Logo";
import SearchBar from "./SearchBar";
import NavLinks from "./NavLinks";
import Wishlist from "./Wishlist";
import Cart from "./Cart";
import UserMenu from "./UserMenu";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#f8f5ef]/90 backdrop-blur-md shadow-sm"
          : "bg-[#f8f5ef]"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:grid lg:grid-cols-[240px_minmax(0,1fr)_auto] lg:gap-5 lg:px-10">

        {/* Logo */}
        <Logo />

        {/* Desktop Navigation */}
        <div className="hidden items-center justify-center gap-8 lg:flex">
          <NavLinks />
        </div>

        {/* Right Side */}
        <div className="flex items-center justify-end gap-2">

          {/* Search - Desktop */}
          <div className="hidden lg:block">
            <SearchBar />
          </div>

          <Wishlist />

          <Cart />

          <UserMenu />

          {/* Mobile Hamburger */}
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            className="ml-1 flex h-10 w-10 items-center justify-center rounded-full border border-[#171512] transition hover:bg-[#171512] hover:text-white lg:hidden"
          >
            {menuOpen ? (
              /* X icon */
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
                  d="M6 6l12 12M18 6L6 18"
                />
              </svg>
            ) : (
              /* Hamburger icon */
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

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="border-t border-black/10 bg-[#f8f5ef] lg:hidden">
          <nav className="flex flex-col px-2 py-2 text-base">
            <div
              onClick={() => setMenuOpen(false)}
              className="flex flex-col gap-5"
            >
              <NavLinks />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}