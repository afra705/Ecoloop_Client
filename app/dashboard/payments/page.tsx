"use client";

import React from "react";
import { CreditCard } from "lucide-react";
import { ModulePlaceholderPage } from "@/app/components/dashboard/ModulePlaceholderPage";

export default function CustomerPaymentsPage() {
  return (
    <ModulePlaceholderPage
      title="Payment History"
      description="Review your completed pickup payments, invoices, and transaction statuses."
      badge="Payments"
      backHref="/dashboard"
      backLabel="Back to Customer Overview"
      icon={CreditCard}
      plannedFeatures={[
        "Transaction history table with dates & amounts",
        "Payment status badges (Paid, Pending, Failed)",
        "Linked pickup request IDs",
        "Downloadable payment summary",
      ]}
    />
  );
}
