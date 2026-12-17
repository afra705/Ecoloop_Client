"use client";

import React from "react";
import { ClipboardList } from "lucide-react";
import { ModulePlaceholderPage } from "@/app/components/dashboard/ModulePlaceholderPage";

export default function CustomerRequestsPage() {
  return (
    <ModulePlaceholderPage
      title="My Collection Requests"
      description="View and track all your submitted waste pickup requests."
      badge="Customer Requests"
      backHref="/dashboard"
      backLabel="Back to Customer Overview"
      icon={ClipboardList}
      plannedFeatures={[
        "Status filter (Pending, Scheduled, Collected, Completed)",
        "Searchable list of pickup requests",
        "Assigned operator & scheduled pickup window",
        "Direct link to individual request details",
      ]}
    />
  );
}
