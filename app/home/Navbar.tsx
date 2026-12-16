"use client";

import React, { useState } from "react";
import Link from "next/link";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Categories", href: "/waste-categories" },
];

function LeafIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
    </svg>
  );
}

function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

function MenuIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 6h16" />
      <path d="M4 12h16" />
      <path d="M4 18h16" />
    </svg>
  );
}

function CloseIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#0F291A]/10 bg-white/95 shadow-[0_4px_20px_-6px_rgba(15,41,26,0.1)] backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href="/"
          onClick={closeMenu}
          className="group flex items-center gap-2.5"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F291A] text-[#B8E368] shadow-xs transition-transform duration-200 group-hover:scale-105">
            <LeafIcon className="h-5 w-5" />
          </span>
          <div className="flex flex-col leading-none">
            <span className="text-xl font-bold tracking-tight text-[#0F291A]">
              Eco<span className="text-[#14532D]">Loop</span>
            </span>
            <span className="text-[10px] font-medium tracking-wider text-[#0F291A]/60 uppercase">
              Smart Waste
            </span>
          </div>
        </Link>

        {/* Desktop Pill Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 rounded-full bg-[#0F291A]/5 p-1.5 ring-1 ring-[#0F291A]/10 md:flex"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-1.5 text-sm font-medium text-[#0F291A] transition-all duration-150 hover:bg-[#0F291A] hover:text-[#B8E368]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Action Buttons */}
        <div className="hidden items-center gap-2.5 md:flex">
          <Link
            href="/sign-in"
            className="rounded-xl border border-[#0F291A]/20 px-4 py-2 text-sm font-semibold text-[#0F291A] transition-colors hover:bg-[#0F291A]/5"
          >
            Login
          </Link>
          <Link
            href="/sign-up"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F291A] px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-[#0F291A]/20 transition-all duration-150 hover:bg-[#14532D] active:scale-[0.98]"
          >
            <span>Register</span>
            <ArrowRightIcon className="h-4 w-4 text-[#B8E368]" />
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#0F291A]/15 bg-[#0F291A]/5 text-[#0F291A] transition-colors hover:bg-[#0F291A] hover:text-[#B8E368] focus:outline-none focus:ring-2 focus:ring-[#14532D] md:hidden"
        >
          {isMenuOpen ? (
            <CloseIcon className="h-5 w-5" />
          ) : (
            <MenuIcon className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      {isMenuOpen && (
        <div
          id="mobile-menu"
          className="border-t border-[#0F291A]/10 bg-white px-4 pt-3 pb-5 shadow-lg md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="rounded-xl px-4 py-2.5 text-base font-medium text-[#0F291A] transition-colors hover:bg-[#0F291A]/5"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="mt-4 flex flex-col gap-2.5 border-t border-[#0F291A]/10 pt-4">
            <Link
              href="/sign-in"
              onClick={closeMenu}
              className="w-full rounded-xl border border-[#0F291A]/20 px-4 py-2.5 text-center text-sm font-semibold text-[#0F291A] transition-colors hover:bg-[#0F291A]/5"
            >
              Login
            </Link>
            <Link
              href="/sign-up"
              onClick={closeMenu}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#0F291A] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#14532D]"
            >
              <span>Register</span>
              <ArrowRightIcon className="h-4 w-4 text-[#B8E368]" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
