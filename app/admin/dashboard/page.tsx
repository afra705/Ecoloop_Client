"use client";

import React from "react";
import Link from "next/link";
import {
  CalendarClock,
  CheckCircle2,
  ClipboardList,
  Clock,
  DollarSign,
  Recycle,
  Scale,
  Truck,
  Users,
} from "lucide-react";
import { AdminCharts } from "@/app/components/dashboard/AdminCharts";
import { StatCard } from "@/app/components/dashboard/StatCard";
import { Badge } from "@/app/components/ui/card";

const adminStats = [
  {
    title: "Total Customers",
    value: "—",
    subtitle: "Registered customer accounts",
    icon: Users,
  },
  {
    title: "Total Operators",
    value: "—",
    subtitle: "Active collection operators",
    icon: Truck,
  },
  {
    title: "Total Collection Requests",
    value: "—",
    subtitle: "Platform-wide pickup requests",
    icon: ClipboardList,
  },
  {
    title: "Pending Requests",
    value: "—",
    subtitle: "Awaiting operator assignment",
    icon: Clock,
  },
  {
    title: "Scheduled Pickups",
    value: "—",
    subtitle: "Confirmed pickup schedules",
    icon: CalendarClock,
  },
  {
    title: "Completed Requests",
    value: "—",
    subtitle: "Successfully completed pickups",
    icon: CheckCircle2,
  },
  {
    title: "Total Waste Collected",
    value: "— kg",
    subtitle: "Total collected waste weight",
    icon: Scale,
  },
  {
    title: "Total Recycled Waste",
    value: "— kg",
    subtitle: "Verified recycled material",
    icon: Recycle,
  },
  {
    title: "Total Revenue",
    value: "—",
    subtitle: "Cumulative platform revenue",
    icon: DollarSign,
  },
];

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#064E3B]/10 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:p-6">
        <div>
          <Badge>Admin Overview</Badge>
          <h2 className="mt-2 text-xl font-bold tracking-tight text-[#064E3B] sm:text-2xl">
            Platform Operations & Analytics
          </h2>
          <p className="mt-1 text-sm text-[#065F46]/80">
            Oversee customers, operators, waste categories, collection areas,
            and platform revenue.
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

      {/* 9 Overview Cards */}
      <section aria-label="Admin overview metrics">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {adminStats.map((stat) => (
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

      {/* 5 Analytics Charts */}
      <AdminCharts />
    </div>
  );
}
