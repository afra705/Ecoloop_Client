"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ClipboardList,
  Eye,
  Loader2,
  PlusCircle,
} from "lucide-react";
import { RequestPickupModal } from "@/app/components/pickup/RequestPickupModal";
import {
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/app/components/ui/card";
import {
  fetchMyPickupRequests,
  type PickupRequestRecord,
  type PickupRequestStatus,
} from "@/lib/pickup-requests-api";

const STATUS_BADGE_MAP: Record<
  PickupRequestStatus,
  "default" | "secondary" | "outline" | "amber" | "blue"
> = {
  REQUESTED: "amber",
  APPROVED: "blue",
  ASSIGNED: "blue",
  SCHEDULED: "blue",
  COLLECTED: "secondary",
  AWAITING_PAYMENT: "amber",
  PAID: "secondary",
  RECYCLING: "blue",
  COMPLETED: "default",
  REJECTED: "outline",
  CANCELLED: "outline",
};

export default function CustomerRequestsPage() {
  const [requests, setRequests] = useState<PickupRequestRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isPickupModalOpen, setIsPickupModalOpen] = useState(false);

  const refreshRequests = useCallback(() => {
    fetchMyPickupRequests()
      .then((data) => {
        setRequests(data);
        setErrorMessage(null);
      })
      .catch(() => {
        // Keep current list on background refresh failure
      });
  }, []);

  useEffect(() => {
    let isCancelled = false;

    fetchMyPickupRequests()
      .then((data) => {
        if (!isCancelled) {
          setRequests(data);
          setErrorMessage(null);
        }
      })
      .catch((error: unknown) => {
        if (!isCancelled) {
          setErrorMessage(
            error instanceof Error
              ? error.message
              : "Unable to load your collection requests."
          );
        }
      })
      .finally(() => {
        if (!isCancelled) {
          setIsLoading(false);
        }
      });

    return () => {
      isCancelled = true;
    };
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#064E3B]/10 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:p-6">
        <div>
          <Badge>My Requests</Badge>
          <h2 className="mt-2 text-xl font-bold tracking-tight text-[#064E3B] sm:text-2xl">
            My Collection Requests
          </h2>
          <p className="mt-1 text-sm text-[#065F46]/80">
            Track your submitted waste pickup requests, saved category prices,
            and collection status.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsPickupModalOpen(true)}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#064E3B] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#065F46]"
        >
          <PlusCircle className="h-4 w-4" />
          <span>New Pickup Request</span>
        </button>
      </div>

      {errorMessage && (
        <div className="flex items-center gap-2.5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
          <span>{errorMessage}</span>
        </div>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Submitted Requests</CardTitle>
          <CardDescription>
            Click any request to view full category snapshots and pickup
            details.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex items-center justify-center py-14 text-sm text-[#065F46]/80">
              <Loader2 className="mr-2 h-5 w-5 animate-spin text-[#047857]" />
              <span>Loading your pickup requests...</span>
            </div>
          ) : requests.length === 0 ? (
            <div className="flex flex-col items-center rounded-2xl border border-dashed border-[#064E3B]/20 bg-[#ECFDF5]/40 py-14 text-center">
              <ClipboardList className="h-8 w-8 text-[#047857]" />
              <p className="mt-3 text-sm font-semibold text-[#064E3B]">
                No collection requests yet
              </p>
              <p className="mt-1 text-xs text-[#065F46]/80">
                Submit your first waste collection request to see it tracked
                here.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-left text-sm">
                <thead>
                  <tr className="border-b border-[#064E3B]/10 text-xs font-semibold text-[#065F46]/75 uppercase">
                    <th className="py-3 pr-4">Request #</th>
                    <th className="py-3 pr-4">Categories</th>
                    <th className="py-3 pr-4">Area</th>
                    <th className="py-3 pr-4">Preferred Date</th>
                    <th className="py-3 pr-4">Collection Fee (USD)</th>
                    <th className="py-3 pr-4">Status</th>
                    <th className="py-3 text-right">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#064E3B]/10">
                  {requests.map((req) => (
                    <tr key={req.id} className="hover:bg-[#ECFDF5]/40">
                      <td className="py-3.5 pr-4 font-mono text-xs font-bold text-[#064E3B]">
                        {req.requestNumber}
                      </td>
                      <td className="py-3.5 pr-4 text-xs font-medium text-[#064E3B]">
                        {req.items.map((i) => i.categoryName).join(", ")}
                      </td>
                      <td className="py-3.5 pr-4 text-xs text-[#065F46]/85">
                        {req.areaSnapshot?.areaName} ({req.areaSnapshot?.city})
                      </td>
                      <td className="py-3.5 pr-4 text-xs text-[#065F46]/85">
                        {req.preferredDate} • {req.timeSlot}
                      </td>
                      <td className="py-3.5 pr-4 text-xs font-semibold text-[#047857]">
                        {req.finalFee !== undefined ? (
                          <div>
                            <p className="font-bold text-[#047857]">
                              Final: ${req.finalFee.toFixed(2)}
                            </p>
                            <p className="text-[11px] font-normal text-[#065F46]/70">
                              Est: ${req.totalEstimatedFee.toFixed(2)}
                            </p>
                          </div>
                        ) : (
                          <div>
                            <p>Est: ${req.totalEstimatedFee.toFixed(2)}</p>
                            <p className="text-[11px] font-normal text-[#065F46]/70">
                              Final pending
                            </p>
                          </div>
                        )}
                      </td>
                      <td className="py-3.5 pr-4">
                        <Badge variant={STATUS_BADGE_MAP[req.status] ?? "amber"}>
                          {req.status}
                        </Badge>
                      </td>
                      <td className="py-3.5 text-right">
                        <Link
                          href={`/dashboard/requests/${req.id}`}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#064E3B]/15 px-3 py-1.5 text-xs font-semibold text-[#064E3B] hover:bg-[#ECFDF5]"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          <span>View</span>
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      <RequestPickupModal
        isOpen={isPickupModalOpen}
        onClose={() => setIsPickupModalOpen(false)}
        onSuccess={refreshRequests}
      />
    </div>
  );
}
