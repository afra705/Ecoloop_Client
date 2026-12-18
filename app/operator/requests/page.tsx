"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Eye,
  Loader2,
  MapPin,
  RefreshCw,
  Search,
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
  fetchOperatorPickupRequests,
  type AdminRequestsPagination,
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

export default function OperatorRequestsPage() {
  const [requests, setRequests] = useState<PickupRequestRecord[]>([]);
  const [pagination, setPagination] = useState<AdminRequestsPagination>({
    total: 0,
    page: 1,
    limit: 10,
    totalPages: 1,
  });

  const [searchInput, setSearchInput] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortBy, setSortBy] = useState("preferredDate");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);

  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
      setPage(1);
    }, 250);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const refreshRequests = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage(null);
    try {
      const data = await fetchOperatorPickupRequests({
        search: debouncedSearch,
        status: statusFilter,
        page,
        limit,
        sortBy,
        sortOrder,
      });
      setRequests(data.requests);
      setPagination(data.pagination);
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Unable to load your assigned collection requests."
      );
    } finally {
      setIsLoading(false);
    }
  }, [debouncedSearch, statusFilter, page, limit, sortBy, sortOrder]);

  useEffect(() => {
    let isCancelled = false;

    fetchOperatorPickupRequests({
      search: debouncedSearch,
      status: statusFilter,
      page,
      limit,
      sortBy,
      sortOrder,
    })
      .then((data) => {
        if (!isCancelled) {
          setRequests(data.requests);
          setPagination(data.pagination);
          setErrorMessage(null);
        }
      })
      .catch((error: unknown) => {
        if (!isCancelled) {
          setErrorMessage(
            error instanceof Error
              ? error.message
              : "Unable to load your assigned collection requests."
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
  }, [debouncedSearch, statusFilter, page, limit, sortBy, sortOrder]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#064E3B]/10 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:p-6">
        <div>
          <Badge>Operator Queue</Badge>
          <h2 className="mt-2 text-xl font-bold tracking-tight text-[#064E3B] sm:text-2xl">
            My Assigned Requests
          </h2>
          <p className="mt-1 text-sm text-[#065F46]/80">
            View waste collection requests assigned specifically to your route.
          </p>
        </div>

        <button
          type="button"
          onClick={() => void refreshRequests()}
          disabled={isLoading}
          className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-[#064E3B]/15 bg-white px-4 py-2 text-xs font-semibold text-[#064E3B] hover:bg-[#ECFDF5] disabled:opacity-50"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${isLoading ? "animate-spin" : ""}`} />
          <span>Refresh</span>
        </button>
      </div>

      {errorMessage && (
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          <div className="flex items-center gap-2.5">
            <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
            <span>{errorMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => void refreshRequests()}
            className="rounded-lg bg-white px-3 py-1 text-xs font-semibold text-red-700 ring-1 ring-red-200"
          >
            Retry
          </button>
        </div>
      )}

      {/* Search, Filters & Table */}
      <Card>
        <CardHeader className="space-y-4">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <CardTitle>Assigned Pickup Queue</CardTitle>
              <CardDescription>
                Showing {requests.length} of {pagination.total} assigned
                requests
              </CardDescription>
            </div>

            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#065F46]/60" />
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search request # or customer name..."
                className="w-full rounded-xl border border-[#064E3B]/15 bg-[#ECFDF5]/40 py-2 pr-3 pl-9 text-sm text-[#064E3B] placeholder:text-[#065F46]/55 focus:border-[#047857] focus:bg-white focus:outline-none sm:w-72"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setPage(1);
              }}
              aria-label="Filter by request status"
              className="rounded-xl border border-[#064E3B]/15 bg-white px-3 py-2 text-xs font-semibold text-[#064E3B] focus:border-[#047857] focus:outline-none"
            >
              <option value="all">All Statuses</option>
              <option value="APPROVED">APPROVED</option>
              <option value="ASSIGNED">ASSIGNED</option>
              <option value="SCHEDULED">SCHEDULED</option>
              <option value="COLLECTED">COLLECTED</option>
              <option value="AWAITING_PAYMENT">AWAITING_PAYMENT</option>
              <option value="PAID">PAID</option>
              <option value="RECYCLING">RECYCLING</option>
              <option value="COMPLETED">COMPLETED</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value);
                setPage(1);
              }}
              aria-label="Sort by field"
              className="rounded-xl border border-[#064E3B]/15 bg-white px-3 py-2 text-xs font-semibold text-[#064E3B] focus:border-[#047857] focus:outline-none"
            >
              <option value="preferredDate">Sort: Preferred Pickup Date</option>
              <option value="createdAt">Sort: Created Date</option>
              <option value="totalEstimatedWeightKg">
                Sort: Estimated Weight
              </option>
              <option value="requestNumber">Sort: Request Number</option>
            </select>

            <select
              value={sortOrder}
              onChange={(e) => {
                setSortOrder(e.target.value as "asc" | "desc");
                setPage(1);
              }}
              aria-label="Sort direction"
              className="rounded-xl border border-[#064E3B]/15 bg-white px-3 py-2 text-xs font-semibold text-[#064E3B] focus:border-[#047857] focus:outline-none"
            >
              <option value="asc">Earliest / Ascending</option>
              <option value="desc">Latest / Descending</option>
            </select>

            <select
              value={limit}
              onChange={(e) => {
                setLimit(Number(e.target.value));
                setPage(1);
              }}
              aria-label="Rows per page"
              className="rounded-xl border border-[#064E3B]/15 bg-white px-3 py-2 text-xs font-semibold text-[#064E3B] focus:border-[#047857] focus:outline-none"
            >
              <option value={5}>5 per page</option>
              <option value={10}>10 per page</option>
              <option value={20}>20 per page</option>
            </select>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-14 text-sm text-[#065F46]/80">
              <Loader2 className="h-6 w-6 animate-spin text-[#047857]" />
              <p className="mt-2 font-medium">
                Loading your assigned requests...
              </p>
            </div>
          ) : requests.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#064E3B]/20 bg-[#ECFDF5]/40 py-14 text-center">
              <ClipboardList className="h-9 w-9 text-[#047857]" />
              <p className="mt-3 text-sm font-semibold text-[#064E3B]">
                No assigned collection requests found
              </p>
              <p className="mt-1 max-w-sm text-xs text-[#065F46]/75">
                {debouncedSearch || statusFilter !== "all"
                  ? "Try clearing your search or status filter."
                  : "Requests assigned to your account by an administrator will appear here."}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto rounded-xl border border-[#064E3B]/10">
              <table className="w-full min-w-[900px] text-left text-sm">
                <thead>
                  <tr className="border-b border-[#064E3B]/10 bg-[#ECFDF5]/60 text-[11px] font-semibold tracking-wider text-[#065F46]/80 uppercase">
                    <th className="px-4 py-3.5">Request #</th>
                    <th className="px-4 py-3.5">Customer</th>
                    <th className="px-4 py-3.5">Pickup Address</th>
                    <th className="px-4 py-3.5">Preferred Date</th>
                    <th className="px-4 py-3.5">Waste Categories</th>
                    <th className="px-4 py-3.5">Est. Weight</th>
                    <th className="px-4 py-3.5">Status</th>
                    <th className="px-4 py-3.5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#064E3B]/10 bg-white">
                  {requests.map((req) => (
                    <tr
                      key={req.id}
                      className="align-middle transition-colors hover:bg-[#ECFDF5]/35"
                    >
                      <td className="px-4 py-4 font-mono text-xs font-bold text-[#064E3B]">
                        {req.requestNumber}
                      </td>

                      <td className="px-4 py-4">
                        <p className="text-xs font-semibold text-[#064E3B]">
                          {req.customer?.name}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#065F46]/75">
                          {req.customer?.phone || req.customer?.email}
                        </p>
                      </td>

                      <td className="px-4 py-4 text-xs">
                        <p className="flex items-center gap-1 font-medium text-[#064E3B]">
                          <MapPin className="h-3.5 w-3.5 shrink-0 text-[#047857]" />
                          <span>{req.areaSnapshot?.areaName}</span>
                        </p>
                        <p className="mt-0.5 line-clamp-1 text-[11px] text-[#065F46]/80">
                          {req.pickupAddress}
                        </p>
                      </td>

                      <td className="px-4 py-4 text-xs">
                        <p className="font-semibold text-[#064E3B]">
                          {req.preferredDate}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#065F46]/75">
                          {req.timeSlot}
                        </p>
                      </td>

                      <td className="px-4 py-4 text-xs font-medium text-[#064E3B]">
                        {req.items.map((i) => i.categoryName).join(", ")}
                      </td>

                      <td className="px-4 py-4 text-xs font-bold text-[#047857]">
                        {req.totalEstimatedWeightKg} kg
                      </td>

                      <td className="px-4 py-4">
                        <Badge
                          variant={STATUS_BADGE_MAP[req.status] ?? "outline"}
                        >
                          {req.status}
                        </Badge>
                      </td>

                      <td className="px-4 py-4 text-right">
                        <Link
                          href={`/operator/requests/${req.id}`}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-[#064E3B]/15 bg-white px-3 py-1.5 text-xs font-semibold text-[#064E3B] shadow-2xs transition-colors hover:bg-[#ECFDF5]"
                        >
                          <Eye className="h-3.5 w-3.5 text-[#047857]" />
                          <span>View Details</span>
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Backend Pagination */}
          {pagination.total > 0 && (
            <div className="flex flex-col items-center justify-between gap-3 border-t border-[#064E3B]/10 pt-4 sm:flex-row">
              <p className="text-xs font-medium text-[#065F46]/80">
                Page {pagination.page} of {pagination.totalPages} (
                {pagination.total} assigned records)
              </p>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={pagination.page <= 1 || isLoading}
                  className="inline-flex items-center gap-1 rounded-xl border border-[#064E3B]/15 px-3 py-1.5 text-xs font-semibold text-[#064E3B] hover:bg-[#ECFDF5] disabled:opacity-50"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setPage((p) => Math.min(pagination.totalPages, p + 1))
                  }
                  disabled={pagination.page >= pagination.totalPages || isLoading}
                  className="inline-flex items-center gap-1 rounded-xl border border-[#064E3B]/15 px-3 py-1.5 text-xs font-semibold text-[#064E3B] hover:bg-[#ECFDF5] disabled:opacity-50"
                >
                  <span>Next</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
