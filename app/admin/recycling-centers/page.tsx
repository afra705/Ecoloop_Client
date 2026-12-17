"use client";

import React from "react";
import { Recycle } from "lucide-react";
import { ModulePlaceholderPage } from "@/app/components/dashboard/ModulePlaceholderPage";

export default function AdminRecyclingCentersPage() {
  return (
    <ModulePlaceholderPage
      title="Recycling Centers"
      description="Manage partner recycling facilities, accepted material types, and processing capacity."
      badge="Admin Module"
      backHref="/admin/dashboard"
      backLabel="Back to Admin Overview"
      icon={Recycle}
      plannedFeatures={[
        "Partner recycling center directory",
        "Accepted waste categories per facility",
        "Facility capacity & operating hours",
        "Handoff & batch volume tracking",
      ]}
    />
  );
}
