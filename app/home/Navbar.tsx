
"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowRight,
  ChevronDown,
  LayoutDashboard,
  Leaf,
  LogOut,
  Menu,
  Recycle,
  UserRound,
  X,
} from "lucide-react";

import { authClient } from "@/lib/auth-client";
import { clearAuthTokenCache } from "@/lib/authenticated-fetch";
import { getRole, ROLE_DASHBOARD_MAP } from "@/lib/roles";
import { ROLE_PROFILE_ROUTES } from "@/app/components/dashboard/dashboard-nav";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Categories", href: "/waste-categories" },
];

export function Navbar() {
  const router = useRouter();
  const pathname = usePathname();

  const { data: session, isPending } = authClient.useSession();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const profileMenuRef = useRef<HTMLDivElement>(null);

  const user = session?.user ?? null;
  const role = user ? getRole(user) : null;
  const dashboardHref = role ? ROLE_DASHBOARD_MAP[role] : "/sign-in";
  const profileHref = role ? ROLE_PROFILE_ROUTES[role] : "/profile";
  const userImage = user?.image ?? null;

  const userInitial = (user?.name || user?.email || "U")
    .charAt(0)
    .toUpperCase();

  const closeMenu = () => {
    setIsMenuOpen(false);
    setIsProfileOpen(false);
  };

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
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
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

//   useEffect(() => {
//   closeMenu();
// }, [pathname]);

  const handleLogout = async () => {
    setIsLoggingOut(true);

    try {
      clearAuthTokenCache();
      await authClient.signOut();
      closeMenu();
      router.push("/");
      router.refresh();
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#064E3B]/10 bg-white/90 shadow-[0_4px_24px_-12px_rgba(6,78,59,0.2)] backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* Logo */}
        <Link
          href="/"
          onClick={closeMenu}
          className="group flex shrink-0 items-center gap-2.5"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#064E3B] text-[#B8E368] shadow-md shadow-[#064E3B]/15 transition-all duration-300 group-hover:rotate-[-6deg] group-hover:scale-105">
            <Leaf className="h-6 w-6" />
          </span>

          <span className="flex flex-col">
            <span className="text-[22px] font-extrabold leading-none tracking-tight text-[#064E3B]">
              Eco<span className="text-[#4D8A32]">Loop</span>
            </span>
            <span className="mt-1 text-[9px] font-bold tracking-[0.2em] text-[#064E3B]/50 uppercase">
              Smart Waste Management
            </span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {navLinks.map((link) => {
            const active = isActive(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`relative rounded-full px-4 py-2.5 text-[13px] font-semibold transition-all duration-200 ${
                  active
                    ? "bg-[#064E3B] text-[#B8E368] shadow-sm"
                    : "text-[#064E3B]/70 hover:bg-[#064E3B]/5 hover:text-[#064E3B]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          {isPending ? (
            <div className="h-10 w-36 animate-pulse rounded-full bg-[#064E3B]/5" />
          ) : user ? (
            <>
              {/* Dashboard */}
              <Link
                href={dashboardHref}
                className="inline-flex items-center gap-2 rounded-full border border-[#064E3B]/15 bg-white px-4 py-2.5 text-[13px] font-bold text-[#064E3B] transition-all duration-200 hover:border-[#064E3B] hover:bg-[#064E3B]/5"
              >
                <LayoutDashboard className="h-4 w-4" />
                Dashboard
              </Link>

              {/* Profile Dropdown */}
              <div ref={profileMenuRef} className="relative">
                <button
                  type="button"
                  onClick={() => setIsProfileOpen((prev) => !prev)}
                  aria-haspopup="menu"
                  aria-expanded={isProfileOpen}
                  className={`flex items-center gap-2.5 rounded-full border bg-white py-1.5 pl-1.5 pr-3 transition-all duration-200 ${
                    isProfileOpen
                      ? "border-[#064E3B]/30 shadow-md"
                      : "border-[#064E3B]/10 shadow-sm hover:border-[#064E3B]/25 hover:shadow-md"
                  }`}
                >
                  {userImage ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={userImage}
                      alt={user.name || "User"}
                      className="h-9 w-9 rounded-full object-cover ring-2 ring-[#B8E368]/30"
                    />
                  ) : (
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#064E3B] text-sm font-bold text-[#B8E368] ring-2 ring-[#B8E368]/30">
                      {userInitial}
                    </span>
                  )}

                  <span className="max-w-28 text-left">
                    <span className="block truncate text-[13px] font-bold text-[#064E3B]">
                      {user.name || "User"}
                    </span>
                    <span className="block text-[10px] font-medium capitalize text-[#064E3B]/50">
                      {role}
                    </span>
                  </span>

                  <ChevronDown
                    className={`h-4 w-4 text-[#064E3B]/50 transition-transform duration-200 ${
                      isProfileOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isProfileOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 z-50 mt-3 w-72 origin-top-right overflow-hidden rounded-2xl border border-[#064E3B]/10 bg-white shadow-2xl shadow-[#064E3B]/15 animate-in fade-in slide-in-from-top-2 duration-200"
                  >
                    {/* Profile Header */}
                    <div className="bg-gradient-to-br from-[#064E3B] to-[#065F46] p-5">
                      <div className="flex items-center gap-3">
                        {userImage ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={userImage}
                            alt={user.name || "User"}
                            className="h-12 w-12 shrink-0 rounded-full border-2 border-[#B8E368]/40 object-cover"
                          />
                        ) : (
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-[#B8E368]/40 bg-white/10 text-lg font-bold text-[#B8E368]">
                            {userInitial}
                          </div>
                        )}

                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-bold text-white">
                            {user.name || "User"}
                          </p>
                          <p className="mt-1 truncate text-xs text-white/60">
                            {user.email}
                          </p>
                        </div>
                      </div>

                      <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#B8E368]/20 bg-[#B8E368]/10 px-3 py-1">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#B8E368]" />
                        <span className="text-[10px] font-bold tracking-wider text-[#B8E368] uppercase">
                          {role}
                        </span>
                      </div>
                    </div>

                    {/* Dropdown Links */}
                    <div className="p-2">
                      <Link
                        role="menuitem"
                        href={profileHref}
                        onClick={closeMenu}
                        className="group flex items-center gap-3 rounded-xl px-3 py-3 transition-colors hover:bg-[#064E3B]/5"
                      >
                        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#064E3B]/5 text-[#064E3B] transition-colors group-hover:bg-[#B8E368]/30">
                          <UserRound className="h-5 w-5" />
                        </span>

                        <span>
                          <span className="block text-sm font-bold text-[#064E3B]">
                            My Profile
                          </span>
                          <span className="mt-0.5 block text-xs text-[#064E3B]/50">
                            Manage your account
                          </span>
                        </span>
                      </Link>

                      <div className="my-1 border-t border-[#064E3B]/10" />

                      <button
                        role="menuitem"
                        type="button"
                        onClick={handleLogout}
                        disabled={isLoggingOut}
                        className="group flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition-colors hover:bg-red-50 disabled:opacity-50"
                      >
                        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-50 text-red-600 transition-colors group-hover:bg-red-100">
                          <LogOut className="h-5 w-5" />
                        </span>

                        <span>
                          <span className="block text-sm font-bold text-red-600">
                            {isLoggingOut ? "Logging out..." : "Sign out"}
                          </span>
                          <span className="mt-0.5 block text-xs text-red-500/60">
                            Securely sign out
                          </span>
                        </span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              <Link
                href="/sign-in"
                className="rounded-full px-5 py-2.5 text-[13px] font-bold text-[#064E3B] transition-colors hover:bg-[#064E3B]/5"
              >
                Login
              </Link>

              <Link
                href="/sign-up"
                className="group inline-flex items-center gap-2 rounded-full bg-[#064E3B] px-5 py-2.5 text-[13px] font-bold text-white shadow-md shadow-[#064E3B]/15 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#065F46] hover:shadow-lg"
              >
                Get Started
                <ArrowRight className="h-4 w-4 text-[#B8E368] transition-transform group-hover:translate-x-1" />
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#064E3B]/10 bg-[#064E3B]/5 text-[#064E3B] transition-colors hover:bg-[#064E3B] hover:text-[#B8E368] lg:hidden"
        >
          {isMenuOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div
          id="mobile-menu"
          className="border-t border-[#064E3B]/10 bg-white px-4 pt-4 pb-6 shadow-xl lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const active = isActive(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
                    active
                      ? "bg-[#064E3B] text-[#B8E368]"
                      : "text-[#064E3B]/75 hover:bg-[#064E3B]/5 hover:text-[#064E3B]"
                  }`}
                >
                  {link.label}
                  {active && <span className="h-1.5 w-1.5 rounded-full bg-[#B8E368]" />}
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 border-t border-[#064E3B]/10 pt-4">
            {isPending ? (
              <div className="h-20 animate-pulse rounded-xl bg-[#064E3B]/5" />
            ) : user ? (
              <div className="space-y-3">
                {/* Mobile User Info */}
                <div className="flex items-center gap-3 rounded-2xl bg-[#064E3B]/5 p-3">
                  {userImage ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={userImage}
                      alt={user.name || "User"}
                      className="h-11 w-11 shrink-0 rounded-full object-cover"
                    />
                  ) : (
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#064E3B] text-sm font-bold text-[#B8E368]">
                      {userInitial}
                    </span>
                  )}

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-[#064E3B]">
                      {user.name || "User"}
                    </p>
                    <p className="truncate text-xs text-[#064E3B]/50">
                      {user.email}
                    </p>
                    <p className="mt-1 text-[10px] font-bold tracking-wider text-[#4D8A32] uppercase">
                      {role}
                    </p>
                  </div>
                </div>

                <Link
                  href={dashboardHref}
                  onClick={closeMenu}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#064E3B] px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-[#065F46]"
                >
                  <LayoutDashboard className="h-4 w-4" />
                  Go to Dashboard
                </Link>

                <Link
                  href={profileHref}
                  onClick={closeMenu}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#064E3B]/15 px-4 py-3 text-sm font-bold text-[#064E3B] transition-colors hover:bg-[#064E3B]/5"
                >
                  <UserRound className="h-4 w-4" />
                  My Profile
                </Link>

                <button
                  type="button"
                  onClick={handleLogout}
                  disabled={isLoggingOut}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm font-bold text-red-600 transition-colors hover:bg-red-100 disabled:opacity-50"
                >
                  <LogOut className="h-4 w-4" />
                  {isLoggingOut ? "Logging out..." : "Sign out"}
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-2">
                <Link
                  href="/sign-in"
                  onClick={closeMenu}
                  className="flex w-full items-center justify-center rounded-xl border border-[#064E3B]/15 px-4 py-3 text-sm font-bold text-[#064E3B] transition-colors hover:bg-[#064E3B]/5"
                >
                  Login
                </Link>

                <Link
                  href="/sign-up"
                  onClick={closeMenu}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#064E3B] px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-[#065F46]"
                >
                  Get Started
                  <ArrowRight className="h-4 w-4 text-[#B8E368]" />
                </Link>
              </div>
            )}
          </div>

          <div className="mt-5 flex items-center justify-center gap-2 text-[10px] font-medium tracking-wider text-[#064E3B]/40 uppercase">
            <Recycle className="h-3.5 w-3.5" />
            Building a greener tomorrow
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
