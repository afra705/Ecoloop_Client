"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  CalendarClock,
  CheckCircle2,
  ClipboardList,
  Clock,
  DollarSign,
  Loader2,
  Recycle,
  Scale,
  Truck,
  Users,
} from "lucide-react";
import { AdminCharts } from "@/app/components/dashboard/AdminCharts";
import { StatCard } from "@/app/components/dashboard/StatCard";
import { Badge } from "@/app/components/ui/card";
import {
  fetchAdminAnalytics,
  type AdminAnalyticsData,
} from "@/lib/analytics-api";

export default function AdminDashboardPage() {
  const [analytics, setAnalytics] = useState<AdminAnalyticsData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    let isCancelled = false;

    fetchAdminAnalytics()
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
              : "Unable to load admin analytics."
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
  const adminStats = [
    {
      title: "Total Customers",
      value: cards ? String(cards.totalCustomers) : "—",
      subtitle: "Registered customer accounts",
      icon: Users,
    },
    {
      title: "Total Operators",
      value: cards ? String(cards.totalOperators) : "—",
      subtitle: "Registered collection operators",
      icon: Truck,
    },
    {
      title: "Total Collection Requests",
      value: cards ? String(cards.totalCollectionRequests) : "—",
      subtitle: "Platform-wide pickup requests",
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
      subtitle: "Confirmed pickup schedules",
      icon: CalendarClock,
    },
    {
      title: "Completed Requests",
      value: cards ? String(cards.completedRequests) : "—",
      subtitle: "Successfully completed pickups",
      icon: CheckCircle2,
    },
    {
      title: "Total Waste Collected",
      value: cards ? `${cards.totalWasteCollectedKg} kg` : "— kg",
      subtitle: "Total collected waste weight",
      icon: Scale,
    },
    {
      title: "Total Recycled Waste",
      value: cards ? `${cards.totalRecycledWasteKg} kg` : "— kg",
      subtitle: "Verified recycled material",
      icon: Recycle,
    },
    {
      title: "Total Revenue",
      value: cards ? `$${cards.totalRevenue.toFixed(2)}` : "—",
      subtitle: "Cumulative platform revenue",
      icon: DollarSign,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#064E3B]/10 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:p-6">
        <div>
          <Badge>Admin Overview</Badge>
          <h2 className="mt-2 text-xl font-bold tracking-tight text-[#064E3B] sm:text-2xl">
            Platform Operations &amp; Analytics
          </h2>
          <p className="mt-1 text-sm text-[#065F46]/80">
            Live MongoDB aggregation metrics across customers, operators,
            collection requests, recycling, and revenue.
          </p>
        </div>

        <Link
          href="/admin/requests"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#064E3B] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#065F46]"
        >
          <ClipboardList className="h-4 w-4" />
          <span>Manage Requests</span>
        </Link>
      </div>

      {errorMessage && (
        <div className="flex items-center gap-2.5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* 9 Overview Cards */}
      <section aria-label="Admin overview metrics">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {adminStats.map((stat) => (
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

      {/* 5 Analytics Charts + Area & Recycling Center Tables */}
      {isLoading ? (
        <div className="flex items-center justify-center rounded-2xl border border-[#064E3B]/10 bg-white py-16 text-sm text-[#065F46]/80">
          <Loader2 className="mr-2 h-5 w-5 animate-spin text-[#047857]" />
          <span>Running MongoDB analytics aggregations...</span>
        </div>
      ) : (
        analytics && <AdminCharts charts={analytics.charts} />
      )}
    </div>
  );
}
