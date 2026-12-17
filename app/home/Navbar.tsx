"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { getRole, ROLE_DASHBOARD_MAP } from "@/lib/roles";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Categories", href: "/waste-categories" },
  { label: "Pricing", href: "/pricing" },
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

function ChevronDownIcon({ className }: { className?: string }) {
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
      <path d="m6 9 6 6 6-6" />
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
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const profileMenuRef = useRef<HTMLDivElement>(null);

  const user = session?.user ?? null;
  const role = user ? getRole(user) : null;
  const dashboardHref = role ? ROLE_DASHBOARD_MAP[role] : "/sign-in";

  const closeMenu = () => {
    setIsMenuOpen(false);
    setIsProfileOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        profileMenuRef.current &&
        !profileMenuRef.current.contains(event.target as Node)
      ) {
        setIsProfileOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await authClient.signOut();
      closeMenu();
      router.push("/");
      router.refresh();
    } finally {
      setIsLoggingOut(false);
    }
  };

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
          {isPending ? (
            <div className="h-10 w-48 animate-pulse rounded-xl bg-[#0F291A]/5" />
          ) : user ? (
            <>
              <Link
                href={dashboardHref}
                className="rounded-xl border border-[#0F291A]/20 px-4 py-2 text-sm font-semibold text-[#0F291A] transition-colors hover:bg-[#0F291A]/5"
              >
                Dashboard
              </Link>

              {/* Profile Dropdown */}
              <div ref={profileMenuRef} className="relative">
                <button
                  type="button"
                  onClick={() => setIsProfileOpen((prev) => !prev)}
                  aria-haspopup="menu"
                  aria-expanded={isProfileOpen}
                  className="flex items-center gap-2 rounded-xl border border-[#0F291A]/20 bg-white px-3 py-1.5 text-sm font-semibold text-[#0F291A] transition-colors hover:bg-[#0F291A]/5"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0F291A] text-xs font-bold text-[#B8E368]">
                    {(user.name || user.email || "U").charAt(0).toUpperCase()}
                  </span>
                  <span className="max-w-28 truncate">{user.name}</span>
                  <ChevronDownIcon
                    className={`h-4 w-4 text-[#0F291A]/60 transition-transform duration-150 ${
                      isProfileOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isProfileOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 mt-2 w-60 overflow-hidden rounded-2xl border border-[#0F291A]/10 bg-white p-1.5 shadow-xl shadow-[#0F291A]/10"
                  >
                    <div className="border-b border-[#0F291A]/10 px-3 py-2">
                      <p className="truncate text-sm font-semibold text-[#0F291A]">
                        {user.name}
                      </p>
                      <p className="truncate text-xs text-[#0F291A]/60">
                        {user.email}
                      </p>
                      <p className="mt-0.5 text-[10px] font-semibold tracking-wide text-[#14532D] uppercase">
                        {role}
                      </p>
                    </div>

                    <Link
                      role="menuitem"
                      href="/profile"
                      onClick={closeMenu}
                      className="mt-1 block rounded-xl px-3 py-2 text-sm font-medium text-[#0F291A] transition-colors hover:bg-[#0F291A]/5"
                    >
                      Profile
                    </Link>

                    <button
                      role="menuitem"
                      type="button"
                      onClick={handleLogout}
                      disabled={isLoggingOut}
                      className="mt-0.5 block w-full rounded-xl px-3 py-2 text-left text-sm font-medium text-red-600 transition-colors hover:bg-red-50 disabled:opacity-60"
                    >
                      {isLoggingOut ? "Logging out..." : "Logout"}
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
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
            </>
          )}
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
            {isPending ? (
              <div className="h-16 w-full animate-pulse rounded-xl bg-[#0F291A]/5" />
            ) : user ? (
              <>
                <div className="flex items-center gap-3 rounded-xl border border-[#0F291A]/10 bg-[#0F291A]/5 px-4 py-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0F291A] text-sm font-bold text-[#B8E368]">
                    {(user.name || user.email || "U").charAt(0).toUpperCase()}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#0F291A]">
                      {user.name}
                    </p>
                    <p className="truncate text-xs text-[#0F291A]/60">
                      {user.email}
                    </p>
                    <p className="text-[10px] font-medium tracking-wide text-[#0F291A]/60 uppercase">
                      {role}
                    </p>
                  </div>
                </div>
                <Link
                  href={dashboardHref}
                  onClick={closeMenu}
                  className="w-full rounded-xl border border-[#0F291A]/20 px-4 py-2.5 text-center text-sm font-semibold text-[#0F291A] transition-colors hover:bg-[#0F291A]/5"
                >
                  Dashboard
                </Link>
                <Link
                  href="/profile"
                  onClick={closeMenu}
                  className="w-full rounded-xl border border-[#0F291A]/20 px-4 py-2.5 text-center text-sm font-semibold text-[#0F291A] transition-colors hover:bg-[#0F291A]/5"
                >
                  Profile
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  disabled={isLoggingOut}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#0F291A] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#14532D] disabled:opacity-65"
                >
                  {isLoggingOut ? "Logging out..." : "Logout"}
                </button>
              </>
            ) : (
              <>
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
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
