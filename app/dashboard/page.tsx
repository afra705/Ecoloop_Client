"use client";

import React from "react";
import Link from "next/link";
import {
  CalendarClock,
  CheckCircle2,
  ClipboardList,
  Clock,
  CreditCard,
  PlusCircle,
  Scale,
} from "lucide-react";
import { StatCard } from "@/app/components/dashboard/StatCard";
import {
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/app/components/ui/card";

const customerStats = [
  {
    title: "Total Requests",
    value: "—",
    subtitle: "All pickup requests submitted",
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
    subtitle: "Upcoming confirmed collections",
    icon: CalendarClock,
  },
  {
    title: "Completed Collections",
    value: "—",
    subtitle: "Successfully collected pickups",
    icon: CheckCircle2,
  },
  {
    title: "Total Waste Collected",
    value: "— kg",
    subtitle: "Cumulative verified weight",
    icon: Scale,
  },
  {
    title: "Total Amount Paid",
    value: "—",
    subtitle: "Completed service payments",
    icon: CreditCard,
  },
];

const statusOverviewItems = [
  { label: "Pending", count: "—", variant: "amber" as const },
  { label: "Assigned / Scheduled", count: "—", variant: "blue" as const },
  { label: "Collected", count: "—", variant: "secondary" as const },
  { label: "Completed", count: "—", variant: "default" as const },
];

export default function CustomerDashboardPage() {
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

        <Link
          href="/dashboard/request-pickup"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#064E3B] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#065F46]"
        >
          <PlusCircle className="h-4 w-4" />
          <span>Request Pickup</span>
        </Link>
      </div>

      {/* 6 Overview Cards */}
      <section aria-label="Customer overview metrics">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {customerStats.map((stat) => (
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
                <tbody>
                  <tr>
                    <td
                      colSpan={4}
                      className="py-10 text-center text-sm text-[#065F46]/75"
                    >
                      No collection requests loaded yet. Recent requests will
                      appear here once connected to the pickup requests API.
                    </td>
                  </tr>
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
                  {item.count}
                </span>
              </div>
            ))}
            <p className="pt-1 text-[11px] text-[#065F46]/70">
              Placeholder status counters — awaiting live API data.
            </p>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
