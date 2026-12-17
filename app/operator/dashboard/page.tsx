"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  CalendarClock,
  CheckCircle2,
  ClipboardList,
  Inbox,
  Loader2,
  PackageCheck,
} from "lucide-react";
import { OperatorCharts } from "@/app/components/dashboard/OperatorCharts";
import { StatCard } from "@/app/components/dashboard/StatCard";
import { Badge } from "@/app/components/ui/card";
import {
  fetchOperatorAnalytics,
  type OperatorAnalyticsData,
} from "@/lib/analytics-api";

export default function OperatorDashboardPage() {
  const [analytics, setAnalytics] = useState<OperatorAnalyticsData | null>(
    null
  );
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    let isCancelled = false;

    fetchOperatorAnalytics()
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
              : "Unable to load operator analytics."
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
  const operatorStats = [
    {
      title: "Total Assigned Requests",
      value: cards ? String(cards.totalAssigned) : "—",
      subtitle: "All requests assigned to you",
      icon: ClipboardList,
    },
    {
      title: "New Assigned Requests",
      value: cards ? String(cards.newAssigned) : "—",
      subtitle: "Newly assigned awaiting pickup",
      icon: Inbox,
    },
    {
      title: "Scheduled Pickups",
      value: cards ? String(cards.scheduledPickups) : "—",
      subtitle: "Confirmed upcoming routes",
      icon: CalendarClock,
    },
    {
      title: "Collected Requests",
      value: cards ? String(cards.collectedRequests) : "—",
      subtitle: "Picked up & awaiting processing",
      icon: PackageCheck,
    },
    {
      title: "Completed Requests",
      value: cards ? String(cards.completedRequests) : "—",
      subtitle: "Completed & verified collections",
      icon: CheckCircle2,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#064E3B]/10 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:p-6">
        <div>
          <Badge>Operator Overview</Badge>
          <h2 className="mt-2 text-xl font-bold tracking-tight text-[#064E3B] sm:text-2xl">
            Collection Operations &amp; Performance
          </h2>
          <p className="mt-1 text-sm text-[#065F46]/80">
            Live metrics scoped to your assigned pickup routes and completed
            collections.
          </p>
        </div>

        <Link
          href="/operator/requests"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#064E3B] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#065F46]"
        >
          <ClipboardList className="h-4 w-4" />
          <span>View Assigned Requests</span>
        </Link>
      </div>

      {errorMessage && (
        <div className="flex items-center gap-2.5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* 5 Overview Cards */}
      <section aria-label="Operator overview metrics">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {operatorStats.map((stat) => (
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

      {/* 3 Charts */}
      {isLoading ? (
        <div className="flex items-center justify-center rounded-2xl border border-[#064E3B]/10 bg-white py-16 text-sm text-[#065F46]/80">
          <Loader2 className="mr-2 h-5 w-5 animate-spin text-[#047857]" />
          <span>Loading operator statistics...</span>
        </div>
      ) : (
        analytics && <OperatorCharts charts={analytics.charts} />
      )}
    </div>
  );
}
