"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  AlertCircle,
  ClipboardList,
  Eye,
  Loader2,
  Search,
  Tags,
  X,
} from "lucide-react";
import {
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/app/components/ui/card";
import {
  fetchAdminPickupRequests,
  type PickupRequestRecord,
} from "@/lib/pickup-requests-api";

export default function AdminRequestsPage() {
  const [requests, setRequests] = useState<PickupRequestRecord[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [viewingRequest, setViewingRequest] =
    useState<PickupRequestRecord | null>(null);

  const loadRequests = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage(null);
    try {
      const data = await fetchAdminPickupRequests({
        search: searchTerm,
        status: statusFilter,
      });
      setRequests(data);
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Unable to load collection requests."
      );
    } finally {
      setIsLoading(false);
    }
  }, [searchTerm, statusFilter]);

  useEffect(() => {
    const timer = setTimeout(() => {
      void loadRequests();
    }, 200);
    return () => clearTimeout(timer);
  }, [loadRequests]);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[#064E3B]/10 bg-white p-5 shadow-sm sm:p-6">
        <Badge>Admin Dispatch</Badge>
        <h2 className="mt-2 text-xl font-bold tracking-tight text-[#064E3B] sm:text-2xl">
          Manage Collection Requests
        </h2>
        <p className="mt-1 text-sm text-[#065F46]/80">
          Review customer waste pickup requests, saved category snapshots, and
          collection statuses.
        </p>
      </div>

      {errorMessage && (
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          <div className="flex items-center gap-2.5">
            <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
            <span>{errorMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => void loadRequests()}
            className="rounded-lg bg-white px-3 py-1 text-xs font-semibold text-red-700 ring-1 ring-red-200"
          >
            Retry
          </button>
        </div>
      )}

      <Card>
        <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <CardTitle>Collection Requests</CardTitle>
            <CardDescription>
              Customer requests saved in MongoDB (`pickup_requests`).
            </CardDescription>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#065F46]/60" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search request #, customer, area..."
                className="w-full rounded-xl border border-[#064E3B]/15 bg-[#ECFDF5]/40 py-2 pr-3 pl-9 text-sm text-[#064E3B] placeholder:text-[#065F46]/55 focus:border-[#047857] focus:bg-white focus:outline-none sm:w-64"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-xl border border-[#064E3B]/15 bg-white px-3 py-2 text-xs font-semibold text-[#064E3B] focus:border-[#047857] focus:outline-none"
            >
              <option value="all">All Statuses</option>
              <option value="REQUESTED">REQUESTED</option>
              <option value="ASSIGNED">ASSIGNED</option>
              <option value="SCHEDULED">SCHEDULED</option>
              <option value="COLLECTED">COLLECTED</option>
              <option value="COMPLETED">COMPLETED</option>
            </select>
          </div>
        </CardHeader>

        <CardContent>
          {isLoading ? (
            <div className="flex items-center justify-center py-14 text-sm text-[#065F46]/80">
              <Loader2 className="mr-2 h-5 w-5 animate-spin text-[#047857]" />
              <span>Loading collection requests...</span>
            </div>
          ) : requests.length === 0 ? (
            <div className="flex flex-col items-center rounded-2xl border border-dashed border-[#064E3B]/20 bg-[#ECFDF5]/40 py-14 text-center">
              <ClipboardList className="h-8 w-8 text-[#047857]" />
              <p className="mt-3 text-sm font-semibold text-[#064E3B]">
                No collection requests found
              </p>
              <p className="mt-1 text-xs text-[#065F46]/80">
                Submitted customer pickup requests will appear here immediately.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[880px] text-left text-sm">
                <thead>
                  <tr className="border-b border-[#064E3B]/10 text-xs font-semibold text-[#065F46]/75 uppercase">
                    <th className="py-3 pr-4">Request #</th>
                    <th className="py-3 pr-4">Customer</th>
                    <th className="py-3 pr-4">Categories</th>
                    <th className="py-3 pr-4">Area</th>
                    <th className="py-3 pr-4">Weight</th>
                    <th className="py-3 pr-4">Est. Fee</th>
                    <th className="py-3 pr-4">Status</th>
                    <th className="py-3 text-right">View</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#064E3B]/10">
                  {requests.map((req) => (
                    <tr key={req.id} className="hover:bg-[#ECFDF5]/40">
                      <td className="py-3.5 pr-4 font-mono text-xs font-bold text-[#064E3B]">
                        {req.requestNumber}
                      </td>
                      <td className="py-3.5 pr-4">
                        <p className="font-semibold text-[#064E3B]">
                          {req.customer?.name}
                        </p>
                        <p className="text-[11px] text-[#065F46]/75">
                          {req.customer?.email}
                        </p>
                      </td>
                      <td className="py-3.5 pr-4 text-xs font-medium text-[#064E3B]">
                        {req.items.map((i) => i.categoryName).join(", ")}
                      </td>
                      <td className="py-3.5 pr-4 text-xs text-[#065F46]/85">
                        {req.areaSnapshot?.areaName} ({req.areaSnapshot?.city})
                      </td>
                      <td className="py-3.5 pr-4 text-xs font-semibold text-[#064E3B]">
                        {req.totalEstimatedWeightKg} kg
                      </td>
                      <td className="py-3.5 pr-4 font-semibold text-[#047857]">
                        ${req.totalEstimatedFee.toFixed(2)}
                      </td>
                      <td className="py-3.5 pr-4">
                        <Badge variant="amber">{req.status}</Badge>
                      </td>
                      <td className="py-3.5 text-right">
                        <button
                          type="button"
                          onClick={() => setViewingRequest(req)}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#064E3B]/15 px-3 py-1.5 text-xs font-semibold text-[#064E3B] hover:bg-[#ECFDF5]"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          <span>View</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Request Details Modal */}
      {viewingRequest && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#064E3B]/45 p-4 backdrop-blur-xs">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#064E3B]/15 bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#064E3B]/10 pb-3">
              <div>
                <h3 className="text-lg font-bold text-[#064E3B]">
                  Request #{viewingRequest.requestNumber}
                </h3>
                <p className="text-xs text-[#065F46]/80">
                  {viewingRequest.customer.name} ({viewingRequest.customer.email})
                </p>
              </div>
              <button
                type="button"
                onClick={() => setViewingRequest(null)}
                aria-label="Close modal"
                className="rounded-lg p-1 text-[#065F46] hover:bg-[#ECFDF5]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-4">
              <div className="grid grid-cols-1 gap-3 rounded-xl border border-[#064E3B]/10 bg-[#ECFDF5]/40 p-4 text-xs sm:grid-cols-2">
                <div>
                  <p className="font-medium text-[#065F46]/75">Service Area</p>
                  <p className="mt-0.5 font-semibold text-[#064E3B]">
                    {viewingRequest.areaSnapshot.areaName} (
                    {viewingRequest.areaSnapshot.city})
                  </p>
                </div>
                <div>
                  <p className="font-medium text-[#065F46]/75">
                    Pickup Address
                  </p>
                  <p className="mt-0.5 font-semibold text-[#064E3B]">
                    {viewingRequest.pickupAddress}
                  </p>
                </div>
                <div>
                  <p className="font-medium text-[#065F46]/75">
                    Preferred Schedule
                  </p>
                  <p className="mt-0.5 font-semibold text-[#064E3B]">
                    {viewingRequest.preferredDate} • {viewingRequest.timeSlot}
                  </p>
                </div>
                <div>
                  <p className="font-medium text-[#065F46]/75">
                    Status / Payment
                  </p>
                  <p className="mt-0.5 font-semibold text-[#064E3B]">
                    {viewingRequest.status} / {viewingRequest.paymentStatus}
                  </p>
                </div>
              </div>

              <div className="divide-y divide-[#064E3B]/10 rounded-xl border border-[#064E3B]/10">
                {viewingRequest.items.map((item) => (
                  <div
                    key={item.categoryId}
                    className="flex items-center justify-between gap-3 p-3.5 text-xs"
                  >
                    <div className="flex items-center gap-3">
                      {item.wasteImageUrl || item.categoryImage ? (
                        <img
                          src={item.wasteImageUrl || item.categoryImage}
                          alt={item.categoryName}
                          className="h-10 w-10 rounded-lg object-cover"
                        />
                      ) : (
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#ECFDF5] text-[#047857]">
                          <Tags className="h-4 w-4" />
                        </div>
                      )}
                      <div>
                        <p className="font-bold text-[#064E3B]">
                          {item.categoryName}
                        </p>
                        <p className="text-[#065F46]/80">
                          {item.estimatedWeightKg} kg × ${item.pricePerKg}/kg
                        </p>
                      </div>
                    </div>
                    <p className="font-bold text-[#064E3B]">
                      ${item.estimatedFee.toFixed(2)}
                    </p>
                  </div>
                ))}
                <div className="flex items-center justify-between bg-[#ECFDF5]/60 p-3.5 text-xs font-bold text-[#064E3B]">
                  <span>
                    Total ({viewingRequest.totalEstimatedWeightKg} kg)
                  </span>
                  <span className="text-sm text-[#047857]">
                    ${viewingRequest.totalEstimatedFee.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
