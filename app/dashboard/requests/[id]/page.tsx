"use client";

import React, { Suspense } from "react";
import { useParams } from "next/navigation";
import { FileText } from "lucide-react";
import { ModulePlaceholderPage } from "@/app/components/dashboard/ModulePlaceholderPage";

function CustomerRequestDetailsContent() {
  const params = useParams<{ id: string }>();
  const requestId = params?.id ?? "—";

  return (
    <ModulePlaceholderPage
      title={`Request Details (#${requestId})`}
      description="Inspect waste categories, pickup schedule, operator assignment, and status timeline."
      badge="Request Details"
      backHref="/dashboard/requests"
      backLabel="Back to My Requests"
      icon={FileText}
      plannedFeatures={[
        "Waste category, weight, and pickup address",
        "Collection status timeline & operator info",
        "Payment status & receipt reference",
        "Cancel or reschedule actions (when eligible)",
      ]}
    />
  );
}

export default function CustomerRequestDetailsPage() {
  return (
    <Suspense fallback={null}>
      <CustomerRequestDetailsContent />
    </Suspense>
  );
}
