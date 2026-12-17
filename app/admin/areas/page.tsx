"use client";

import React from "react";
import { MapPin } from "lucide-react";
import { ModulePlaceholderPage } from "@/app/components/dashboard/ModulePlaceholderPage";

export default function AdminAreasPage() {
  return (
    <ModulePlaceholderPage
      title="Manage Collection Areas"
      description="Define service zones, postal coverage, and pickup schedules."
      badge="Admin Module"
      backHref="/admin/dashboard"
      backLabel="Back to Admin Overview"
      icon={MapPin}
      plannedFeatures={[
        "City & neighborhood collection zone directory",
        "Assigned operator coverage per area",
        "Area-level pickup schedule windows",
        "Enable or pause service coverage",
      ]}
    />
  );
}
