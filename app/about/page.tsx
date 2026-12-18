
import React from "react";
import Navbar from "@/app/home/Navbar";
import Footer from "@/app/home/Footer";
import {
  Leaf,
  Recycle,
  Target,
  Eye,
  ArrowRight,
  Sprout,
  CheckCircle2,
} from "lucide-react";

const Page = () => {
  return (
    <div className="min-h-screen bg-[#ECFDF5] text-[#064E3B]">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-[#064E3B]/10 bg-gradient-to-br from-white via-[#ECFDF5] to-[#D1FAE5] px-4 py-20 sm:px-6 lg:py-24">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#047857]/10 blur-3xl" />
          <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-[#B8E368]/20 blur-3xl" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#047857]/20 bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#047857] shadow-sm">
                <Leaf size={15} />
                About EcoLoop
              </span>

              <h1 className="mt-6 text-4xl leading-tight font-extrabold tracking-tight text-[#064E3B] sm:text-5xl lg:text-6xl">
                Making Waste Management{" "}
                <span className="text-[#047857]">Smarter</span> for Everyone.
              </h1>

              <p className="mt-6 max-w-xl text-sm leading-8 text-[#065F46]/85 sm:text-base">
                EcoLoop makes waste collection simple, organized, and
                accessible. We encourage responsible recycling and help
                create a cleaner, greener environment for everyone.
              </p>

              <a
                href="/services"
                className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#064E3B] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#064E3B]/15 transition-all duration-300 hover:-translate-y-1 hover:bg-[#065F46]"
              >
                Explore Our Services
                <ArrowRight size={17} />
              </a>
            </div>

            {/* Hero Illustration */}
            <div className="relative mx-auto flex w-full max-w-md items-center justify-center">
              <div className="absolute h-72 w-72 rounded-full bg-[#D1FAE5] sm:h-80 sm:w-80" />

              <div className="relative flex h-64 w-64 items-center justify-center rounded-full border-[12px] border-white bg-gradient-to-br from-[#047857] to-[#064E3B] shadow-2xl sm:h-72 sm:w-72">
                <Recycle
                  size={125}
                  strokeWidth={1.4}
                  className="text-[#B8E368]"
                />
              </div>

              <div className="absolute top-5 right-2 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#064E3B]/10 bg-white text-[#047857] shadow-lg sm:right-0">
                <Leaf size={32} />
              </div>

              <div className="absolute bottom-5 left-0 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#064E3B]/10 bg-white text-[#047857] shadow-lg">
                <Sprout size={32} />
              </div>
            </div>
          </div>
        </section>

        {/* About EcoLoop */}
        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-24">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <div className="relative overflow-hidden rounded-3xl border border-[#064E3B]/10 bg-white p-8 shadow-sm sm:p-10">
              <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#D1FAE5]/70" />

              <div className="relative">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#ECFDF5] text-[#047857]">
                  <Recycle size={34} />
                </div>

                <h3 className="mt-8 text-2xl font-bold text-[#064E3B]">
                  Small Actions, Greener Future
                </h3>

                <p className="mt-4 text-sm leading-8 text-[#065F46]/85">
                  Responsible waste management starts with the right
                  collection and sorting process. Every properly managed
                  waste item can contribute to a cleaner environment.
                </p>

                <div className="mt-7 space-y-4">
                  {[
                    "Convenient waste collection requests",
                    "Organized collection management",
                    "Responsible waste sorting and recycling",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <CheckCircle2
                        size={19}
                        className="shrink-0 text-[#047857]"
                      />
                      <span className="text-sm font-medium text-[#064E3B]">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#047857]">
                Who We Are
              </span>

              <h2 className="mt-4 text-3xl leading-tight font-extrabold text-[#064E3B] sm:text-4xl">
                A Better Way to Manage Waste
              </h2>

              <p className="mt-6 text-sm leading-8 text-[#065F46]/85 sm:text-base">
                EcoLoop is a smart waste collection and recycling platform
                designed to make waste management easier for households
                and businesses.
              </p>

              <p className="mt-4 text-sm leading-8 text-[#065F46]/85 sm:text-base">
                Through our platform, customers can request waste pickup
                while collection operators manage the process efficiently.
                Collected waste is sorted into recyclable and
                non-recyclable materials to support responsible disposal
                and recycling.
              </p>

              <div className="mt-8 h-1.5 w-24 rounded-full bg-[#B8E368]" />
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="border-y border-[#064E3B]/10 bg-white px-4 py-20 sm:px-6 lg:py-24">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#047857]">
                What Drives Us
              </span>

              <h2 className="mt-4 text-3xl font-extrabold text-[#064E3B] sm:text-4xl">
                Our Mission & Vision
              </h2>

              <p className="mt-4 text-sm leading-7 text-[#065F46]/80">
                Building better waste management habits through
                convenience, responsibility, and sustainability.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {/* Mission Card */}
              <div className="group rounded-2xl border border-[#064E3B]/10 bg-[#ECFDF5]/60 p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#047857]/30 hover:bg-white hover:shadow-xl hover:shadow-[#064E3B]/5 sm:p-10">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D1FAE5] text-[#047857] transition-colors group-hover:bg-[#064E3B] group-hover:text-white">
                  <Target size={28} />
                </div>

                <h3 className="mt-6 text-2xl font-bold text-[#064E3B]">
                  Our Mission
                </h3>

                <p className="mt-4 text-sm leading-8 text-[#065F46]/85">
                  To simplify waste collection and promote responsible
                  recycling through an accessible and organized platform
                  that makes proper waste management easier for everyone.
                </p>
              </div>

              {/* Vision Card */}
              <div className="group rounded-2xl border border-[#064E3B]/10 bg-[#ECFDF5]/60 p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#047857]/30 hover:bg-white hover:shadow-xl hover:shadow-[#064E3B]/5 sm:p-10">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D1FAE5] text-[#047857] transition-colors group-hover:bg-[#064E3B] group-hover:text-white">
                  <Eye size={28} />
                </div>

                <h3 className="mt-6 text-2xl font-bold text-[#064E3B]">
                  Our Vision
                </h3>

                <p className="mt-4 text-sm leading-8 text-[#065F46]/85">
                  To encourage a cleaner and more sustainable environment
                  where waste is managed responsibly and recycling becomes
                  a natural part of everyday life.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="px-4 py-16 sm:px-6">
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#064E3B] px-6 py-12 text-center shadow-lg sm:px-12 sm:py-16">
            <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-white/5" />
            <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[#B8E368]/10" />

            <div className="relative">
              <Leaf className="mx-auto h-9 w-9 text-[#B8E368]" />

              <h2 className="mt-5 text-2xl font-bold text-white sm:text-4xl">
                Be Part of a Greener Tomorrow
              </h2>

              <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/75">
                Make responsible waste management a part of your everyday
                life. Start with a simple collection request.
              </p>

              <a
                href="/services"
                className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#B8E368] px-6 py-3 text-sm font-bold text-[#064E3B] transition-all duration-300 hover:-translate-y-1 hover:bg-white"
              >
                Explore Services
                <ArrowRight size={17} />
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Page;
