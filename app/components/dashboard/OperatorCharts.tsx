"use client";

import React from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ChartCard } from "./ChartCard";

const collectionStatsPlaceholder = [
  { label: "W1", assigned: 0, completed: 0 },
  { label: "W2", assigned: 0, completed: 0 },
  { label: "W3", assigned: 0, completed: 0 },
  { label: "W4", assigned: 0, completed: 0 },
];

const categoryDistributionPlaceholder = [
  { name: "Organic", value: 1 },
  { name: "Plastic", value: 1 },
  { name: "Paper", value: 1 },
  { name: "Metal", value: 1 },
  { name: "E-Waste", value: 1 },
];

const weightTrendPlaceholder = [
  { label: "Mon", weightKg: 0 },
  { label: "Tue", weightKg: 0 },
  { label: "Wed", weightKg: 0 },
  { label: "Thu", weightKg: 0 },
  { label: "Fri", weightKg: 0 },
  { label: "Sat", weightKg: 0 },
];

const PIE_COLORS = ["#064E3B", "#065F46", "#047857", "#10B981", "#6EE7B7"];

export function OperatorCharts() {
  return (
    <section
      aria-label="Operator analytics charts"
      className="grid grid-cols-1 gap-6 lg:grid-cols-2"
    >
      <ChartCard
        title="Collection Statistics"
        description="Assigned vs. completed pickups over recent periods"
      >
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={collectionStatsPlaceholder}>
            <CartesianGrid strokeDasharray="3 3" stroke="#064E3B1A" />
            <XAxis dataKey="label" stroke="#065F46" fontSize={12} />
            <YAxis stroke="#065F46" fontSize={12} allowDecimals={false} />
            <Tooltip />
            <Legend />
            <Bar
              dataKey="assigned"
              name="Assigned"
              fill="#064E3B"
              radius={[6, 6, 0, 0]}
            />
            <Bar
              dataKey="completed"
              name="Completed"
              fill="#047857"
              radius={[6, 6, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard
        title="Waste Category Distribution"
        description="Equal placeholder slices until category metrics load"
      >
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={categoryDistributionPlaceholder}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={52}
              outerRadius={82}
              paddingAngle={3}
            >
              {categoryDistributionPlaceholder.map((entry, idx) => (
                <Cell
                  key={entry.name}
                  fill={PIE_COLORS[idx % PIE_COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard
        title="Total Collected Waste Weight"
        description="Daily collected weight (kg) awaiting operator collection logs"
        className="lg:col-span-2"
      >
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={weightTrendPlaceholder}>
            <CartesianGrid strokeDasharray="3 3" stroke="#064E3B1A" />
            <XAxis dataKey="label" stroke="#065F46" fontSize={12} />
            <YAxis stroke="#065F46" fontSize={12} allowDecimals={false} />
            <Tooltip />
            <Area
              type="monotone"
              dataKey="weightKg"
              name="Weight (kg)"
              stroke="#047857"
              fill="#047857"
              fillOpacity={0.2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </ChartCard>
    </section>
  );
}
