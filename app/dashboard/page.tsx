"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  CalendarClock,
  CheckCircle2,
  ClipboardList,
  Clock,
  CreditCard,
  PlusCircle,
  Scale,
} from "lucide-react";
import { RequestPickupModal } from "@/app/components/pickup/RequestPickupModal";
import { StatCard } from "@/app/components/dashboard/StatCard";
import {
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/app/components/ui/card";
import {
  fetchCustomerAnalytics,
  type CustomerAnalyticsData,
} from "@/lib/analytics-api";

export default function CustomerDashboardPage() {
  const [analytics, setAnalytics] = useState<CustomerAnalyticsData | null>(
    null
  );
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isPickupModalOpen, setIsPickupModalOpen] = useState(false);

  const refreshAnalytics = useCallback(() => {
    fetchCustomerAnalytics()
      .then((data) => {
        setAnalytics(data);
        setErrorMessage(null);
      })
      .catch(() => {
        // Keep current dashboard metrics if background refresh fails
      });
  }, []);

  useEffect(() => {
    let isCancelled = false;

    fetchCustomerAnalytics()
      .then((data) => {
        if (!isCancelled) {
          setAnalytics(data);
          setErrorMessage(null);
        }
      })
      .catch((error: unknown) => {
        if (!isCancelled) {
          setErrorMessage(
            error instanceof Error
              ? error.message
              : "Unable to load customer dashboard metrics."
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

  const cards = analytics?.cards;
  const customerStats = [
    {
      title: "Total Requests",
      value: cards ? String(cards.totalRequests) : "—",
      subtitle: "All pickup requests submitted",
      icon: ClipboardList,
    },
    {
      title: "Pending Requests",
      value: cards ? String(cards.pendingRequests) : "—",
      subtitle: "Awaiting operator assignment",
      icon: Clock,
    },
    {
      title: "Scheduled Pickups",
      value: cards ? String(cards.scheduledPickups) : "—",
      subtitle: "Upcoming confirmed collections",
      icon: CalendarClock,
    },
    {
      title: "Completed Collections",
      value: cards ? String(cards.completedCollections) : "—",
      subtitle: "Successfully collected pickups",
      icon: CheckCircle2,
    },
    {
      title: "Total Waste Collected",
      value: cards ? `${cards.totalWasteCollectedKg} kg` : "— kg",
      subtitle: "Cumulative verified weight",
      icon: Scale,
    },
    {
      title: "Total Amount Paid",
      value: cards ? `$${cards.totalAmountPaid.toFixed(2)}` : "—",
      subtitle: "Completed service payments",
      icon: CreditCard,
    },
  ];

  const statusOverviewItems = [
    {
      label: "Pending",
      count: cards ? String(cards.pendingRequests) : "—",
      variant: "amber" as const,
    },
    {
      label: "Assigned / Scheduled",
      count: cards ? String(cards.scheduledPickups) : "—",
      variant: "blue" as const,
    },
    {
      label: "Completed",
      count: cards ? String(cards.completedCollections) : "—",
      variant: "default" as const,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#064E3B]/10 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:p-6">
        <div>
          <Badge>Customer Overview</Badge>
          <h2 className="mt-2 text-xl font-bold tracking-tight text-[#064E3B] sm:text-2xl">
            Smart Waste Collection Summary
          </h2>
          <p className="mt-1 text-sm text-[#065F46]/80">
            Track your pickup requests, scheduled collections, and payment
            activity in one place.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsPickupModalOpen(true)}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#064E3B] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#065F46]"
        >
          <PlusCircle className="h-4 w-4" />
          <span>Request Pickup</span>
        </button>
      </div>

      {errorMessage && (
        <div className="flex items-center gap-2.5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* 6 Overview Cards */}
      <section aria-label="Customer overview metrics">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {customerStats.map((stat) => (
            <StatCard
              key={stat.title}
              title={stat.title}
              value={isLoading ? "..." : stat.value}
              subtitle={stat.subtitle}
              icon={stat.icon}
            />
          ))}
        </div>
      </section>

      {/* Recent Collection Requests & Request Status Overview */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Recent Collection Requests */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between gap-3">
            <div>
              <CardTitle>Recent Collection Requests</CardTitle>
              <CardDescription>
                Latest pickup requests and their current status
              </CardDescription>
            </div>
            <Link
              href="/dashboard/requests"
              className="text-xs font-semibold text-[#047857] hover:text-[#064E3B]"
            >
              View all
            </Link>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-[#064E3B]/10 text-xs font-semibold text-[#065F46]/75 uppercase">
                    <th className="py-2.5 pr-4">Request ID</th>
                    <th className="py-2.5 pr-4">Category</th>
                    <th className="py-2.5 pr-4">Scheduled Date</th>
                    <th className="py-2.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#064E3B]/10">
                  {!analytics || analytics.recentRequests.length === 0 ? (
                    <tr>
                      <td
                        colSpan={4}
                        className="py-10 text-center text-sm text-[#065F46]/75"
                      >
                        {isLoading
                          ? "Loading your recent collection requests..."
                          : "No collection requests submitted yet."}
                      </td>
                    </tr>
                  ) : (
                    analytics.recentRequests.map((req) => (
                      <tr key={req.id}>
                        <td className="py-3 pr-4 font-mono text-xs text-[#064E3B]">
                          {req.id.slice(-8)}
                        </td>
                        <td className="py-3 pr-4 font-semibold text-[#064E3B]">
                          {req.categoryName}
                        </td>
                        <td className="py-3 pr-4 text-xs text-[#065F46]/80">
                          {req.scheduledDate
                            ? new Date(req.scheduledDate).toLocaleDateString()
                            : "—"}
                        </td>
                        <td className="py-3">
                          <Badge variant="outline" className="capitalize">
                            {req.status}
                          </Badge>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Request Status Overview */}
        <Card>
          <CardHeader>
            <CardTitle>Request Status Overview</CardTitle>
            <CardDescription>
              Breakdown by collection workflow stage
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {statusOverviewItems.map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between rounded-xl border border-[#064E3B]/10 bg-[#ECFDF5]/40 px-4 py-3"
              >
                <Badge variant={item.variant}>{item.label}</Badge>
                <span className="text-sm font-bold text-[#064E3B]">
                  {isLoading ? "..." : item.count}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      <RequestPickupModal
        isOpen={isPickupModalOpen}
        onClose={() => setIsPickupModalOpen(false)}
        onSuccess={refreshAnalytics}
      />
    </div>
  );
}
