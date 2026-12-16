import React from "react";
import Link from "next/link";

interface NeighborAvatar {
  initials: string;
  bgColor: string;
}

const neighborAvatars: NeighborAvatar[] = [
  { initials: "SR", bgColor: "bg-[#F2D7B6]" },
  { initials: "DK", bgColor: "bg-[#C7DEC4]" },
  { initials: "TN", bgColor: "bg-[#D9C7AD]" },
];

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

function ArrowDownRightIcon({ className }: { className?: string }) {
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
      <path d="m7 7 10 10" />
      <path d="M17 7v10H7" />
    </svg>
  );
}

function RecycleIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.785 1.785 0 0 1-.004-1.784L7.196 9.5" />
      <path d="M11 19h8.203a1.83 1.83 0 0 0 1.556-.89 1.784 1.784 0 0 0 0-1.775l-1.226-2.12" />
      <path d="m14 16-3 3 3 3" />
      <path d="M8.293 13.596 7.196 9.5 3.1 10.598" />
      <path d="m9.344 5.811 1.093-1.892A1.83 1.83 0 0 1 11.985 3a1.784 1.784 0 0 1 1.546.888l3.943 6.843" />
      <path d="m13.378 9.633 4.096 1.098 1.097-4.096" />
    </svg>
  );
}

export function Banner() {
  return (
    <section
      aria-label="EcoLoop hero banner"
      style={{ backgroundImage: "url('/hero-banner-bg.jpg')" }}
      className="relative flex min-h-[600px] w-full items-center overflow-hidden bg-[#14532D] bg-cover bg-[72%_center] bg-no-repeat sm:min-h-[680px] md:bg-[65%_center] lg:min-h-[750px] lg:bg-center"
    >
      {/* Dark forest-green horizontal gradient overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(90deg,rgba(15,41,26,0.95)_0%,rgba(20,54,34,0.86)_44%,rgba(20,54,34,0.45)_74%,rgba(20,54,34,0.20)_100%)]"
      />

      {/* Subtle top/bottom vignette */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#0F291A]/65 via-transparent to-[#0F291A]/30"
      />

      {/* Left Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-xl">
          <div
            style={{ animationDelay: "0ms" }}
            className="animate-hero-fade-up inline-flex items-center gap-2.5 rounded-md border border-white/20 bg-white/5 px-3.5 py-1.5 backdrop-blur-xs"
          >
            <span className="h-2 w-2 rounded-full bg-[#B8E368] shadow-[0_0_8px_rgba(184,227,104,0.85)]" />
            <span className="text-[11px] font-medium tracking-[0.14em] text-white/90 uppercase">
              Cleaner Cities. Greener Habits.
            </span>
          </div>

          <h1
            style={{ animationDelay: "90ms" }}
            className="animate-hero-fade-up mt-6 font-serif text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-[4.5rem] lg:leading-[1.06]"
          >
            Smart pickups.
            <br />
            Cleaner <span className="text-[#B8E368] italic">tomorrow.</span>
          </h1>

          <p
            style={{ animationDelay: "170ms" }}
            className="animate-hero-fade-up mt-5 max-w-md text-base leading-relaxed text-white/80 sm:text-[17px]"
          >
            EcoLoop connects households with reliable doorstep collection,
            guided waste sorting, and verified recycling across your city.
          </p>

          <div
            style={{ animationDelay: "250ms" }}
            className="animate-hero-fade-up mt-8 flex flex-wrap items-center gap-5"
          >
            <Link
              href="/sign-in"
              className="inline-flex items-center gap-2.5 rounded-xl bg-[#B8E368] px-6 py-3.5 text-sm font-semibold text-[#14532D] shadow-lg shadow-black/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#c6eb7e] active:translate-y-0"
            >
              <span>Request a Pickup</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>

            <Link
              href="/services"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-white/90 transition-colors hover:text-[#B8E368]"
            >
              <span>Explore Services</span>
              <ArrowDownRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </Link>
          </div>

          {/* <div
            style={{ animationDelay: "330ms" }}
            className="animate-hero-fade-up mt-10 flex items-center gap-3.5"
          >
            <div className="flex items-center -space-x-2">
              {neighborAvatars.map((avatar) => (
                <span
                  key={avatar.initials}
                  className={`flex h-8 w-8 items-center justify-center rounded-full text-[11px] font-bold text-[#14532D] ring-2 ring-[#143922] ${avatar.bgColor}`}
                >
                  {avatar.initials}
                </span>
              ))}
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-xs font-bold text-[#14532D] ring-2 ring-[#143922]">
                +
              </span>
            </div>

            <p className="text-sm text-white/75">
              <strong className="font-semibold text-white">2,400+</strong>{" "}
              households recycling with EcoLoop
            </p>
          </div> */}
        </div>
      </div>

      {/* Bottom-Right Accent */}
      <div className="pointer-events-none absolute right-6 bottom-6 z-10 hidden flex-col items-end gap-3 sm:flex lg:right-10 lg:bottom-8">
        <div className="flex items-center gap-2.5 rounded-md border border-white/15 bg-[#143922]/75 px-3.5 py-2 backdrop-blur-sm">
          <RecycleIcon className="h-5 w-5 text-[#B8E368]" />
          <span className="text-[10px] leading-tight font-semibold tracking-[0.12em] text-white/90 uppercase">
            EcoLoop
            <br />
            Verified Recycling
          </span>
        </div>
        <p className="text-right text-[10px] leading-snug tracking-[0.14em] text-white/70 uppercase">
          Doorstep Pickup
          <br />
          Sustainable Sorting
        </p>
      </div>
    </section>
  );
}

export default Banner;
