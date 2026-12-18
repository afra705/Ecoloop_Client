
"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  Leaf,
  Recycle,
  Loader2,
  AlertCircle,
  Truck,
  Sprout,
  Search,
} from "lucide-react";

import Navbar from "@/app/home/Navbar";
import Footer from "@/app/home/Footer";
import { RequestPickupModal } from "@/app/components/pickup/RequestPickupModal";
import { authClient } from "@/lib/auth-client";
import {
  fetchActiveCategories,
  resolveCategoryImageUrl,
  type WasteCategory,
} from "@/lib/categories-api";
import { getRole, ROLE_DASHBOARD_MAP } from "@/lib/roles";

export default function ServicesPage() {
  const router = useRouter();
  const { data: session } = authClient.useSession();

  const [categories, setCategories] = useState<WasteCategory[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isPickupModalOpen, setIsPickupModalOpen] = useState(false);
  const [pickupCategoryId, setPickupCategoryId] = useState<
    string | undefined
  >(undefined);

  useEffect(() => {
    let isCancelled = false;

    fetchActiveCategories()
      .then((data) => {
        if (!isCancelled) {
          setCategories(data.filter((item) => item.status === "active"));
          setErrorMessage(null);
        }
      })
      .catch((error: unknown) => {
        if (!isCancelled) {
          setErrorMessage(
            error instanceof Error
              ? error.message
              : "Unable to load services right now."
          );
        }
      })
      .finally(() => {
        if (!isCancelled) {
          setIsLoading(false);
        }
      });

    return () => {
      isCancelled = true;
    };
  }, []);

  const handleRequestPickup = (categoryId?: string) => {
    if (!session?.user) {
      router.push("/sign-in");
      return;
    }

    const role = getRole(session.user);

    if (role === "customer") {
      setPickupCategoryId(categoryId);
      setIsPickupModalOpen(true);
      return;
    }

    router.push(ROLE_DASHBOARD_MAP[role]);
  };

  return (
    <div className="min-h-screen bg-[#ECFDF5] text-[#064E3B]">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-[#064E3B]/10 bg-gradient-to-br from-white via-[#ECFDF5] to-[#D1FAE5] px-4 py-20 sm:px-6 lg:py-24">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#047857]/10 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-[#B8E368]/20 blur-3xl" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#047857]/20 bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#047857] shadow-sm">
                <Leaf size={15} />
                Our Services
              </span>

              <h1 className="mt-6 text-4xl leading-tight font-extrabold tracking-tight text-[#064E3B] sm:text-5xl lg:text-6xl">
                Smart Waste Collection for a{" "}
                <span className="text-[#047857]">Greener Future.</span>
              </h1>

              <p className="mt-6 max-w-xl text-sm leading-8 text-[#065F46]/85 sm:text-base">
                Discover our waste collection services. Choose from
                available waste categories and request a convenient
                pickup through EcoLoop.
              </p>

              <button
                onClick={() => handleRequestPickup()}
                className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#064E3B] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#064E3B]/15 transition-all duration-300 hover:-translate-y-1 hover:bg-[#065F46]"
              >
                Request Waste Pickup
                <ArrowRight size={17} />
              </button>
            </div>

            {/* Hero Illustration */}
            <div className="relative mx-auto flex w-full max-w-md items-center justify-center">
              <div className="absolute h-72 w-72 rounded-full bg-[#D1FAE5] sm:h-80 sm:w-80" />

              <div className="relative flex h-64 w-64 items-center justify-center rounded-full border-[12px] border-white bg-gradient-to-br from-[#047857] to-[#064E3B] shadow-2xl sm:h-72 sm:w-72">
                <Truck
                  size={115}
                  strokeWidth={1.4}
                  className="text-[#B8E368]"
                />
              </div>

              <div className="absolute top-5 right-2 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#064E3B]/10 bg-white text-[#047857] shadow-lg">
                <Recycle size={32} />
              </div>

              <div className="absolute bottom-5 left-0 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#064E3B]/10 bg-white text-[#047857] shadow-lg">
                <Sprout size={32} />
              </div>
            </div>
          </div>
        </section>

        {/* Services Introduction */}
        <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#047857]">
              What We Collect
            </span>

            <h2 className="mt-4 text-3xl font-extrabold text-[#064E3B] sm:text-4xl">
              Available Collection Services
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#065F46]/80">
              Explore the waste categories currently accepted by
              EcoLoop. Each category includes its collection details
              and available pickup options.
            </p>
          </div>
        </section>

        {/* Dynamic Services */}
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center rounded-3xl border border-[#064E3B]/10 bg-white py-16 text-sm text-[#065F46]/80 shadow-sm">
              <Loader2 className="h-8 w-8 animate-spin text-[#047857]" />
              <p className="mt-3 font-medium">Loading our services...</p>
            </div>
          ) : errorMessage ? (
            <div className="mx-auto flex max-w-xl flex-col items-center rounded-3xl border border-red-200 bg-white p-8 text-center shadow-sm">
              <AlertCircle className="h-8 w-8 text-red-600" />
              <h2 className="mt-3 text-lg font-bold text-[#064E3B]">
                Could Not Load Services
              </h2>
              <p className="mt-2 text-sm text-red-700">
                {errorMessage}
              </p>
              <button
                onClick={() => window.location.reload()}
                className="mt-5 rounded-xl bg-[#064E3B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#065F46]"
              >
                Try Again
              </button>
            </div>
          ) : categories.length === 0 ? (
            <div className="mx-auto flex max-w-xl flex-col items-center rounded-3xl border border-dashed border-[#064E3B]/20 bg-white p-10 text-center shadow-sm">
              <Recycle className="h-10 w-10 text-[#047857]" />
              <h2 className="mt-4 text-lg font-bold text-[#064E3B]">
                No Services Available
              </h2>
              <p className="mt-2 text-sm text-[#065F46]/80">
                Our collection services will appear here when
                available categories are published.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map((category) => {
                const imageUrl = resolveCategoryImageUrl(
                  category.imageUrl
                );

                return (
                  <div
                    key={category.id}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-[#064E3B]/10 bg-white shadow-sm shadow-[#064E3B]/5 transition-all duration-300 hover:-translate-y-1 hover:border-[#047857]/30 hover:shadow-xl hover:shadow-[#064E3B]/10"
                  >
                    {/* Service Image */}
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#D1FAE5]">
                      {imageUrl ? (
                        <img
                          src={imageUrl}
                          alt={category.name}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#ECFDF5] to-[#D1FAE5]">
                          <Recycle
                            size={55}
                            className="text-[#047857]/70"
                          />
                        </div>
                      )}

                      <div className="absolute inset-0 bg-gradient-to-t from-[#064E3B]/40 via-transparent to-transparent" />

                      <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-bold text-[#064E3B] shadow-sm">
                        <span className="h-2 w-2 rounded-full bg-[#10B981]" />
                        Available
                      </span>
                    </div>

                    {/* Service Details */}
                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="text-xl font-bold text-[#064E3B]">
                          {category.name}
                        </h3>

                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ECFDF5] text-[#047857]">
                          <Recycle size={21} />
                        </div>
                      </div>

                      <p className="mt-3 line-clamp-3 min-h-[4.5rem] text-sm leading-7 text-[#065F46]/85">
                        {category.description}
                      </p>

                      {/* Collection Rate */}
                      {category.pricePerKg > 0 && (
                        <div className="mt-5 flex items-center justify-between rounded-xl border border-[#064E3B]/10 bg-[#ECFDF5]/60 p-3.5">
                          <span className="text-xs font-semibold text-[#065F46]/80">
                            Collection Rate
                          </span>
                          <span className="text-base font-extrabold text-[#064E3B]">
                            ${Number(category.pricePerKg).toFixed(2)}
                            <span className="ml-1 text-xs font-medium text-[#065F46]/75">
                              / kg
                            </span>
                          </span>
                        </div>
                      )}

                      {/* Accepted Waste */}
                      <div className="mt-4 flex items-center gap-2 text-xs font-medium text-[#047857]">
                        <CheckCircle2 size={15} />
                        <span>Accepted for scheduled pickup</span>
                      </div>

                      {/* Request Button */}
                      <div className="mt-auto border-t border-[#064E3B]/10 pt-5">
                        <button
                          onClick={() =>
                            handleRequestPickup(category.id)
                          }
                          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#064E3B] px-4 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#065F46]"
                        >
                          Request Pickup
                          <ArrowRight size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Bottom CTA */}
        <section className="px-4 pb-20 sm:px-6">
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#064E3B] px-6 py-12 text-center shadow-lg sm:px-12 sm:py-16">
            <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-white/5" />
            <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[#B8E368]/10" />

            <div className="relative">
              <Leaf className="mx-auto h-9 w-9 text-[#B8E368]" />

              <h2 className="mt-5 text-2xl font-bold text-white sm:text-4xl">
                Ready to Manage Your Waste Responsibly?
              </h2>

              <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/75">
                Choose an available collection category and schedule
                your waste pickup with EcoLoop.
              </p>

              <button
                onClick={() => handleRequestPickup()}
                className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#B8E368] px-6 py-3 text-sm font-bold text-[#064E3B] transition-all duration-300 hover:-translate-y-1 hover:bg-white"
              >
                Request Waste Pickup
                <ArrowRight size={17} />
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Existing Pickup Modal */}
      <RequestPickupModal
        isOpen={isPickupModalOpen}
        initialCategoryId={pickupCategoryId}
        onClose={() => setIsPickupModalOpen(false)}
      />
      <Footer />
    </div>
  );
}
