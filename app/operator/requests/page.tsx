"use client";

import React from "react";
import { ClipboardList } from "lucide-react";
import { ModulePlaceholderPage } from "@/app/components/dashboard/ModulePlaceholderPage";

export default function OperatorRequestsPage() {
  return (
    <ModulePlaceholderPage
      title="My Assigned Requests"
      description="Review pickup requests assigned to your route and manage collection status."
      badge="Operator Queue"
      backHref="/operator/dashboard"
      backLabel="Back to Operator Overview"
      icon={ClipboardList}
      plannedFeatures={[
        "Assigned pickup queue with area & schedule info",
        "Filter by Assigned, Scheduled, Collected, Completed",
        "Customer address & contact summary",
        "Quick link to collection management details",
      ]}
    />
  );
}
