"use client";

import React from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ChartCard } from "./ChartCard";

const monthlyRequestsPlaceholder = [
  { month: "Jan", requests: 0 },
  { month: "Feb", requests: 0 },
  { month: "Mar", requests: 0 },
  { month: "Apr", requests: 0 },
  { month: "May", requests: 0 },
  { month: "Jun", requests: 0 },
];

const monthlyRevenuePlaceholder = [
  { month: "Jan", revenue: 0 },
  { month: "Feb", revenue: 0 },
  { month: "Mar", revenue: 0 },
  { month: "Apr", revenue: 0 },
  { month: "May", revenue: 0 },
  { month: "Jun", revenue: 0 },
];

const wasteCategoryPlaceholder = [
  { name: "Organic", value: 1 },
  { name: "Plastic", value: 1 },
  { name: "Paper", value: 1 },
  { name: "Metal", value: 1 },
  { name: "E-Waste", value: 1 },
];

const recycledComparisonPlaceholder = [
  { name: "Recycled", value: 1 },
  { name: "Non-Recycled", value: 1 },
];

const requestStatusPlaceholder = [
  { status: "Pending", count: 0 },
  { status: "Scheduled", count: 0 },
  { status: "Collected", count: 0 },
  { status: "Completed", count: 0 },
];

const CATEGORY_COLORS = ["#064E3B", "#065F46", "#047857", "#10B981", "#6EE7B7"];
const RECYCLED_COLORS = ["#047857", "#D1FAE5"];

export function AdminCharts() {
  return (
    <section
      aria-label="Admin analytics charts"
      className="grid grid-cols-1 gap-6 lg:grid-cols-2"
    >
      {/* 1. Monthly Collection Requests */}
      <ChartCard
        title="Monthly Collection Requests"
        description="Total pickup requests submitted per month"
      >
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={monthlyRequestsPlaceholder}>
            <CartesianGrid strokeDasharray="3 3" stroke="#064E3B1A" />
            <XAxis dataKey="month" stroke="#065F46" fontSize={12} />
            <YAxis stroke="#065F46" fontSize={12} allowDecimals={false} />
            <Tooltip />
            <Bar
              dataKey="requests"
              name="Requests"
              fill="#064E3B"
              radius={[6, 6, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* 2. Monthly Revenue */}
      <ChartCard
        title="Monthly Revenue"
        description="Total platform revenue trend by month"
      >
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={monthlyRevenuePlaceholder}>
            <CartesianGrid strokeDasharray="3 3" stroke="#064E3B1A" />
            <XAxis dataKey="month" stroke="#065F46" fontSize={12} />
            <YAxis stroke="#065F46" fontSize={12} allowDecimals={false} />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="revenue"
              name="Revenue"
              stroke="#047857"
              strokeWidth={2.5}
              dot={{ r: 4, fill: "#064E3B" }}
            />
          </LineChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* 3. Waste Category Distribution */}
      <ChartCard
        title="Waste Category Distribution"
        description="Equal placeholder slices until category data loads"
      >
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={wasteCategoryPlaceholder}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={52}
              outerRadius={82}
              paddingAngle={3}
            >
              {wasteCategoryPlaceholder.map((entry, idx) => (
                <Cell
                  key={entry.name}
                  fill={CATEGORY_COLORS[idx % CATEGORY_COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* 4. Recycled vs Non-Recycled Waste */}
      <ChartCard
        title="Recycled vs Non-Recycled Waste"
        description="Equal placeholder split until recycling logs load"
      >
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={recycledComparisonPlaceholder}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={52}
              outerRadius={82}
              paddingAngle={3}
            >
              {recycledComparisonPlaceholder.map((entry, idx) => (
                <Cell
                  key={entry.name}
                  fill={RECYCLED_COLORS[idx % RECYCLED_COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* 5. Collection Request Status Distribution */}
      <ChartCard
        title="Collection Request Status Distribution"
        description="Current request counts across workflow stages"
        className="lg:col-span-2"
      >
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={requestStatusPlaceholder}>
            <CartesianGrid strokeDasharray="3 3" stroke="#064E3B1A" />
            <XAxis dataKey="status" stroke="#065F46" fontSize={12} />
            <YAxis stroke="#065F46" fontSize={12} allowDecimals={false} />
            <Tooltip />
            <Bar
              dataKey="count"
              name="Requests"
              fill="#047857"
              radius={[6, 6, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
    </section>
  );
}
