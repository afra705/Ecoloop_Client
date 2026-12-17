"use client";

import React, { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  Leaf,
  Loader2,
  Tags,
  X,
} from "lucide-react";
import Navbar from "@/app/home/Navbar";
import { Badge, Card, CardContent } from "@/app/components/ui/card";
import { RequestPickupModal } from "@/app/components/pickup/RequestPickupModal";
import { authClient } from "@/lib/auth-client";
import {
  fetchActiveCategories,
  resolveCategoryImageUrl,
  type WasteCategory,
} from "@/lib/categories-api";
import { getRole, ROLE_DASHBOARD_MAP } from "@/lib/roles";

export default function WasteCategoriesPage() {
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const [categories, setCategories] = useState<WasteCategory[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] =
    useState<WasteCategory | null>(null);
  const [pickupModalCategoryId, setPickupModalCategoryId] = useState<
    string | undefined
  >(undefined);
  const [isPickupModalOpen, setIsPickupModalOpen] = useState(false);

  const loadCategories = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage(null);
    try {
      const data = await fetchActiveCategories();
      setCategories(data.filter((item) => item.status === "active"));
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Unable to load waste categories right now."
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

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
              : "Unable to load waste categories right now."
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
      setSelectedCategory(null);
      setPickupModalCategoryId(categoryId);
      setIsPickupModalOpen(true);
      return;
    }

    router.push(ROLE_DASHBOARD_MAP[role]);
  };

  return (
    <div className="min-h-screen bg-[#ECFDF5] text-[#064E3B]">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <section className="mx-auto max-w-3xl text-center">
          <Badge>
            <Leaf className="h-3.5 w-3.5" />
            <span>Waste Categories</span>
          </Badge>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#064E3B] sm:text-4xl">
            All Active Waste Categories
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#065F46]/85 sm:text-base">
            Browse every active recyclable and general waste category supported
            by EcoLoop collection teams.
          </p>
        </section>

        <section className="mt-10 sm:mt-12">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center rounded-3xl border border-[#064E3B]/10 bg-white py-16 text-sm text-[#065F46]/80 shadow-sm">
              <Loader2 className="h-7 w-7 animate-spin text-[#047857]" />
              <p className="mt-3 font-medium">Loading waste categories...</p>
            </div>
          ) : errorMessage ? (
            <div className="mx-auto flex max-w-xl flex-col items-center rounded-3xl border border-red-200 bg-white p-8 text-center shadow-sm">
              <AlertCircle className="h-8 w-8 text-red-600" />
              <h2 className="mt-3 text-base font-bold text-[#064E3B]">
                Could Not Load Categories
              </h2>
              <p className="mt-1.5 text-sm text-red-700">{errorMessage}</p>
              <button
                type="button"
                onClick={() => void loadCategories()}
                className="mt-5 rounded-xl bg-[#064E3B] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#065F46]"
              >
                Try Again
              </button>
            </div>
          ) : categories.length === 0 ? (
            <div className="mx-auto flex max-w-xl flex-col items-center rounded-3xl border border-dashed border-[#064E3B]/20 bg-white p-10 text-center shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#ECFDF5] text-[#047857]">
                <Tags className="h-6 w-6" />
              </div>
              <h2 className="mt-4 text-base font-bold text-[#064E3B]">
                No Active Categories Available
              </h2>
              <p className="mt-1.5 text-sm text-[#065F46]/80">
                Active waste categories will appear here once published.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map((category) => {
                const imgSrc = resolveCategoryImageUrl(category.imageUrl);
                const examples = Array.isArray(category.examples)
                  ? category.examples.filter(
                      (item): item is string =>
                        typeof item === "string" && item.trim().length > 0
                    )
                  : [];

                return (
                  <Card
                    key={category.id}
                    className="group flex flex-col overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#064E3B]/10"
                  >
                    <div
                      id={category.id}
                      className="relative h-48 w-full overflow-hidden bg-[#ECFDF5]"
                    >
                      {imgSrc ? (
                        <img
                          src={imgSrc}
                          alt={category.name}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-[#047857]/70">
                          <Tags className="h-12 w-12" />
                        </div>
                      )}

                      {category.pricePerKg > 0 && (
                        <div className="absolute top-3 right-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-[#064E3B] shadow-sm ring-1 ring-[#064E3B]/10 backdrop-blur-xs">
                          ${category.pricePerKg} / kg
                        </div>
                      )}
                    </div>

                    <CardContent className="flex flex-1 flex-col justify-between p-6 pt-5">
                      <div>
                        <h2 className="text-lg font-bold tracking-tight text-[#064E3B]">
                          {category.name}
                        </h2>
                        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#065F46]/85">
                          {category.description}
                        </p>

                        {examples.length > 0 && (
                          <div className="mt-4">
                            <p className="text-[11px] font-semibold tracking-wider text-[#065F46]/70 uppercase">
                              Accepted Waste Examples
                            </p>
                            <div className="mt-1.5 flex flex-wrap gap-1.5">
                              {examples.map((example) => (
                                <Badge key={example} variant="outline">
                                  {example}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="mt-6 flex items-center justify-between gap-2 border-t border-[#064E3B]/10 pt-4">
                        <button
                          type="button"
                          onClick={() => setSelectedCategory(category)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#047857] transition-colors hover:text-[#064E3B]"
                        >
                          <span>Learn More</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRequestPickup(category.id)}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-[#064E3B] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#065F46]"
                        >
                          <span>Request Pickup</span>
                        </button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </section>
      </main>

      {/* Category Details Modal */}
      {selectedCategory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#064E3B]/45 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-2xl border border-[#064E3B]/15 bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#064E3B]/10 pb-3">
              <h3 className="text-lg font-bold text-[#064E3B]">
                {selectedCategory.name}
              </h3>
              <button
                type="button"
                onClick={() => setSelectedCategory(null)}
                aria-label="Close modal"
                className="rounded-lg p-1 text-[#065F46] hover:bg-[#ECFDF5]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-4">
              {selectedCategory.imageUrl ? (
                <img
                  src={resolveCategoryImageUrl(selectedCategory.imageUrl)}
                  alt={selectedCategory.name}
                  className="h-52 w-full rounded-2xl object-cover ring-1 ring-[#064E3B]/10"
                />
              ) : (
                <div className="flex h-40 w-full items-center justify-center rounded-2xl bg-[#ECFDF5] text-[#047857]">
                  <Tags className="h-10 w-10" />
                </div>
              )}

              <div className="flex items-center justify-between">
                <Badge>Active Category</Badge>
                <span className="text-sm font-bold text-[#047857]">
                  ${selectedCategory.pricePerKg} / kg
                </span>
              </div>

              <p className="text-sm leading-relaxed text-[#065F46]/90">
                {selectedCategory.description}
              </p>

              {Array.isArray(selectedCategory.examples) &&
                selectedCategory.examples.length > 0 && (
                  <div>
                    <p className="text-[11px] font-semibold tracking-wider text-[#065F46]/70 uppercase">
                      Accepted Waste Examples
                    </p>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {selectedCategory.examples.map((example) => (
                        <Badge key={example} variant="outline">
                          {example}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

              <div className="flex items-center justify-end gap-2.5 border-t border-[#064E3B]/10 pt-4">
                <button
                  type="button"
                  onClick={() => setSelectedCategory(null)}
                  className="rounded-xl border border-[#064E3B]/15 px-4 py-2 text-xs font-semibold text-[#064E3B] hover:bg-[#ECFDF5]"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => handleRequestPickup(selectedCategory.id)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#064E3B] px-4 py-2 text-xs font-semibold text-white hover:bg-[#065F46]"
                >
                  <span>Request Pickup</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3-Step Request Pickup Modal */}
      <RequestPickupModal
        isOpen={isPickupModalOpen}
        initialCategoryId={pickupModalCategoryId}
        onClose={() => setIsPickupModalOpen(false)}
      />
    </div>
  );
}
