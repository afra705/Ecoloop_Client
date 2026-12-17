"use client";

import React from "react";
import { PlusCircle } from "lucide-react";
import { ModulePlaceholderPage } from "@/app/components/dashboard/ModulePlaceholderPage";

export default function RequestPickupPage() {
  return (
    <ModulePlaceholderPage
      title="Create Pickup Request"
      description="Schedule a new waste collection pickup for your location."
      badge="Customer Workflow"
      backHref="/dashboard"
      backLabel="Back to Customer Overview"
      icon={PlusCircle}
      plannedFeatures={[
        "Waste category & estimated weight selector",
        "Service area & pickup address details",
        "Preferred pickup date and time slot",
        "Estimated fee summary & request submission",
      ]}
    />
  );
}
