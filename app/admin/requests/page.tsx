"use client";

import React from "react";
import { ClipboardList } from "lucide-react";
import { ModulePlaceholderPage } from "@/app/components/dashboard/ModulePlaceholderPage";

export default function AdminRequestsPage() {
  return (
    <ModulePlaceholderPage
      title="Manage Collection Requests"
      description="Review incoming pickup requests, assign operators, and track completion across all areas."
      badge="Admin Module"
      backHref="/admin/dashboard"
      backLabel="Back to Admin Overview"
      icon={ClipboardList}
      plannedFeatures={[
        "All-requests table with status & area filters",
        "Assign or reassign collection operators",
        "Inspect customer, category, and payment status",
        "Track request lifecycle from Pending to Completed",
      ]}
    />
  );
}
