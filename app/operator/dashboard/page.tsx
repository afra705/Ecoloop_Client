"use client";

import React from "react";
import Link from "next/link";
import {
  CalendarClock,
  CheckCircle2,
  ClipboardList,
  Inbox,
  PackageCheck,
} from "lucide-react";
import { OperatorCharts } from "@/app/components/dashboard/OperatorCharts";
import { StatCard } from "@/app/components/dashboard/StatCard";
import { Badge } from "@/app/components/ui/card";

const operatorStats = [
  {
    title: "Total Assigned Requests",
    value: "—",
    subtitle: "All requests assigned to you",
    icon: ClipboardList,
  },
  {
    title: "New Assigned Requests",
    value: "—",
    subtitle: "Newly assigned awaiting pickup",
    icon: Inbox,
  },
  {
    title: "Scheduled Pickups",
    value: "—",
    subtitle: "Confirmed upcoming routes",
    icon: CalendarClock,
  },
  {
    title: "Collected Requests",
    value: "—",
    subtitle: "Picked up & awaiting processing",
    icon: PackageCheck,
  },
  {
    title: "Completed Requests",
    value: "—",
    subtitle: "Completed & verified collections",
    icon: CheckCircle2,
  },
];

export default function OperatorDashboardPage() {
  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#064E3B]/10 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:p-6">
        <div>
          <Badge>Operator Overview</Badge>
          <h2 className="mt-2 text-xl font-bold tracking-tight text-[#064E3B] sm:text-2xl">
            Collection Operations & Performance
          </h2>
          <p className="mt-1 text-sm text-[#065F46]/80">
            Monitor assigned pickups, collection progress, and waste weight
            metrics.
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

      {/* 5 Overview Cards */}
      <section aria-label="Operator overview metrics">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {operatorStats.map((stat) => (
            <StatCard
              key={stat.title}
              title={stat.title}
              value={stat.value}
              subtitle={stat.subtitle}
              icon={stat.icon}
            />
          ))}
        </div>
      </section>

      {/* 3 Charts */}
      <OperatorCharts />
    </div>
  );
}
