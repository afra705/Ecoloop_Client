"use client";

import React, { Suspense } from "react";
import { useParams } from "next/navigation";
import { PackageCheck } from "lucide-react";
import { ModulePlaceholderPage } from "@/app/components/dashboard/ModulePlaceholderPage";

function OperatorRequestDetailsContent() {
  const params = useParams<{ id: string }>();
  const requestId = params?.id ?? "—";

  return (
    <ModulePlaceholderPage
      title={`Collection Management (#${requestId})`}
      description="Inspect pickup details, record actual collected weight, and update collection status."
      badge="Operator Action"
      backHref="/operator/requests"
      backLabel="Back to Assigned Requests"
      icon={PackageCheck}
      plannedFeatures={[
        "Customer pickup address & waste category details",
        "Verified waste weight entry",
        "Status transition controls (Scheduled → Collected → Completed)",
        "Recycling handoff notes",
      ]}
    />
  );
}

export default function OperatorRequestDetailsPage() {
  return (
    <Suspense fallback={null}>
      <OperatorRequestDetailsContent />
    </Suspense>
  );
}
