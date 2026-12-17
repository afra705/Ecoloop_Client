"use client";

import React from "react";
import { DollarSign } from "lucide-react";
import { ModulePlaceholderPage } from "@/app/components/dashboard/ModulePlaceholderPage";

export default function AdminPricingPage() {
  return (
    <ModulePlaceholderPage
      title="Pricing Configuration"
      description="Manage base pickup fees, per-kg rates by waste category, and recycling incentives."
      badge="Admin Module"
      backHref="/admin/dashboard"
      backLabel="Back to Admin Overview"
      icon={DollarSign}
      plannedFeatures={[
        "Base service fee & weight tier rules",
        "Per-kg pricing overrides by waste category",
        "Service area surcharge configuration",
        "Recycling discount & credit rates",
      ]}
    />
  );
}
