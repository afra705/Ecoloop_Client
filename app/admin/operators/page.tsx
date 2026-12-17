"use client";

import React from "react";
import { Users } from "lucide-react";
import { ModulePlaceholderPage } from "@/app/components/dashboard/ModulePlaceholderPage";

export default function AdminOperatorsPage() {
  return (
    <ModulePlaceholderPage
      title="Manage Operators"
      description="View registered collection operators, assign service areas, and monitor availability."
      badge="Admin Module"
      backHref="/admin/dashboard"
      backLabel="Back to Admin Overview"
      icon={Users}
      plannedFeatures={[
        "Operator directory with contact & status info",
        "Assign operators to collection areas",
        "Workload & completed pickup summary",
        "Active / inactive operator status controls",
      ]}
    />
  );
}
