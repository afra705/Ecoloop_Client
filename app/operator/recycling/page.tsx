"use client";

import React from "react";
import { Recycle } from "lucide-react";
import { ModulePlaceholderPage } from "@/app/components/dashboard/ModulePlaceholderPage";

export default function OperatorRecyclingPage() {
  return (
    <ModulePlaceholderPage
      title="Recycling Records"
      description="Log and review recycled vs. non-recycled material batches from collected pickups."
      badge="Recycling"
      backHref="/operator/dashboard"
      backLabel="Back to Operator Overview"
      icon={Recycle}
      plannedFeatures={[
        "Recycled batch logs by waste category",
        "Recycled weight vs. residual waste tracking",
        "Linked collection request references",
        "Facility handoff timestamps",
      ]}
    />
  );
}
