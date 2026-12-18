"use client";

import React, { useEffect, useState } from "react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Recycle,
  Scale,
  Search,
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
import type { PickupRequestStatus } from "@/lib/pickup-requests-api";
import {
  processCategoryRecycling,
  completeOperatorRecyclingRequest,
  fetchOperatorRecyclingRequests,
  type OperatorRecyclingDetail,
} from "@/lib/recycling-api";
import {
  fetchActiveRecyclingCentersList,
  type RecyclingCenter,
} from "@/lib/recycling-centers-api";

interface RequestFormDraft {
  recycledWeights: Record<string, string>;
  recyclingCenterId: string;
  notes: string;
}

const STATUS_BADGE_MAP: Partial<
  Record<
    PickupRequestStatus,
    "default" | "secondary" | "outline" | "amber" | "blue"
  >
> = {
  PAID: "secondary",
  COMPLETED: "default",
};

const cleanWeight = (value: number): number =>
  Math.round((value + Number.EPSILON) * 1e6) / 1e6;

function validateRecyclableInput(
  raw: string,
  actualCollectedWeightKg: number
): string | null {
  if (raw.trim() === "") {
    return null;
  }

  const recycled = Number(raw);
  if (!Number.isFinite(recycled) || recycled < 0) {
    return "Recyclable kg must be a valid non-negative number.";
  }

  if (recycled > actualCollectedWeightKg) {
    return `Recyclable kg (${recycled} kg) cannot exceed actual collected weight (${actualCollectedWeightKg} kg).`;
  }

  return null;
}

export default function OperatorRecyclingPage() {
  const [requests, setRequests] = useState<OperatorRecyclingDetail[]>([]);
  const [centers, setCenters] = useState<RecyclingCenter[]>([]);
  const [selectedRequestId, setSelectedRequestId] = useState<string | null>(
    null
  );

  const [searchInput, setSearchInput] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("PAID");

  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const [centersError, setCentersError] = useState<string | null>(null);
  const [requestDrafts, setRequestDrafts] = useState<
    Record<string, RequestFormDraft>
  >({});
  const [isSavingRecords, setIsSavingRecords] = useState(false);
  const [isConfirmCompleteOpen, setIsConfirmCompleteOpen] = useState(false);
  const [isCompleting, setIsCompleting] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
    }, 250);
    return () => clearTimeout(timer);
  }, [searchInput]);

  useEffect(() => {
    let isCancelled = false;

    const loadCenters = () => {
      fetchActiveRecyclingCentersList()
        .then((list) => {
          if (!isCancelled) {
            setCenters(list);
            setCentersError(null);
          }
        })
        .catch((error: unknown) => {
          if (!isCancelled) {
            setCentersError(
              error instanceof Error
                ? error.message
                : "Unable to load active recycling centers."
            );
          }
        });
    };

    loadCenters();
    window.addEventListener("focus", loadCenters);

    return () => {
      isCancelled = true;
      window.removeEventListener("focus", loadCenters);
    };
  }, []);

  useEffect(() => {
    let isCancelled = false;

    fetchOperatorRecyclingRequests({
      search: debouncedSearch,
      status: statusFilter,
    })
      .then((data) => {
        if (isCancelled) return;
        setRequests(data);
        setErrorMessage(null);
        setSelectedRequestId((prev) => {
          if (prev && data.some((d) => d.request.id === prev)) return prev;
          return data[0]?.request.id ?? null;
        });
      })
      .catch((error: unknown) => {
        if (!isCancelled) {
          setErrorMessage(
            error instanceof Error
              ? error.message
              : "Unable to load eligible paid recycling requests."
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
  }, [debouncedSearch, statusFilter]);

  const selectedDetail =
    requests.find((r) => r.request.id === selectedRequestId) ?? null;

  const getRequestDraft = (requestId: string): RequestFormDraft => {
    return (
      requestDrafts[requestId] ?? {
        recycledWeights: {},
        recyclingCenterId: "",
        notes: "",
      }
    );
  };

  const updateRecyclableInput = (
    requestId: string,
    categoryId: string,
    value: string
  ) => {
    setRequestDrafts((prev) => {
      const current = prev[requestId] ?? {
        recycledWeights: {},
        recyclingCenterId: "",
        notes: "",
      };
      return {
        ...prev,
        [requestId]: {
          ...current,
          recycledWeights: {
            ...current.recycledWeights,
            [categoryId]: value,
          },
        },
      };
    });
  };

  const updateRequestField = (
    requestId: string,
    patch: Partial<Pick<RequestFormDraft, "recyclingCenterId" | "notes">>
  ) => {
    setRequestDrafts((prev) => {
      const current = prev[requestId] ?? {
        recycledWeights: {},
        recyclingCenterId: "",
        notes: "",
      };
      return {
        ...prev,
        [requestId]: {
          ...current,
          ...patch,
        },
      };
    });
  };

  const handleSaveRecyclingRecord = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!selectedDetail || isSavingRecords) return;

    setActionError(null);
    setActionSuccess(null);

    const reqId = selectedDetail.request.id;
    const draft = getRequestDraft(reqId);
    const pendingItems = selectedDetail.recyclingRecords.filter(
      (rec) => rec.status === "PENDING"
    );

    if (pendingItems.length === 0) {
      setActionError("All waste categories have already been processed.");
      return;
    }

    const categoriesToSave: Array<{
      categoryId: string;
      categoryName: string;
      recycledWeightKg: number;
      nonRecycledWeightKg: number;
    }> = [];

    for (const rec of pendingItems) {
      const raw = (draft.recycledWeights[rec.categoryId] ?? "").trim();
      if (!raw) continue;

      const err = validateRecyclableInput(raw, rec.actualCollectedWeightKg);
      if (err) {
        setActionError(`${rec.categoryName}: ${err}`);
        return;
      }

      const recycledWeightKg = cleanWeight(Number(raw));
      const nonRecycledWeightKg = cleanWeight(
        rec.actualCollectedWeightKg - recycledWeightKg
      );

      categoriesToSave.push({
        categoryId: rec.categoryId,
        categoryName: rec.categoryName,
        recycledWeightKg,
        nonRecycledWeightKg,
      });
    }

    if (categoriesToSave.length === 0) {
      setActionError(
        "Please enter Recyclable kg for at least one pending category before saving."
      );
      return;
    }

    setIsSavingRecords(true);
    try {
      let latestDetail = selectedDetail;

      for (const item of categoriesToSave) {
        latestDetail = await processCategoryRecycling(reqId, item.categoryId, {
          recycledWeightKg: item.recycledWeightKg,
          nonRecycledWeightKg: item.nonRecycledWeightKg,
          ...(draft.recyclingCenterId
            ? { recyclingCenterId: draft.recyclingCenterId }
            : {}),
          ...(draft.notes.trim() ? { notes: draft.notes.trim() } : {}),
        });
      }

      setRequests((prev) =>
        prev.map((item) => (item.request.id === reqId ? latestDetail : item))
      );

      const savedNames = categoriesToSave.map((c) => c.categoryName).join(", ");
      setActionSuccess(
        `Saved recycling record for ${savedNames} (${latestDetail.summary.processedCategories}/${latestDetail.summary.totalCategories} processed).`
      );
    } catch (error) {
      setActionError(
        error instanceof Error
          ? error.message
          : "Unable to save recycling record."
      );
    } finally {
      setIsSavingRecords(false);
    }
  };

  const handleConfirmComplete = async () => {
    if (!selectedDetail || isCompleting) return;
    setIsCompleting(true);
    setActionError(null);
    setActionSuccess(null);

    try {
      const updatedDetail = await completeOperatorRecyclingRequest(
        selectedDetail.request.id
      );
      setRequests((prev) =>
        prev.map((item) =>
          item.request.id === updatedDetail.request.id ? updatedDetail : item
        )
      );
      setIsConfirmCompleteOpen(false);
      setActionSuccess(
        `Request #${updatedDetail.request.requestNumber} marked as COMPLETED.`
      );
    } catch (error) {
      setIsConfirmCompleteOpen(false);
      setActionError(
        error instanceof Error
          ? error.message
          : "Unable to mark request as completed."
      );
    } finally {
      setIsCompleting(false);
    }
  };

  const selectedDraft = selectedDetail
    ? getRequestDraft(selectedDetail.request.id)
    : null;

  const hasAnyPendingValidationError =
    selectedDetail !== null &&
    selectedDraft !== null &&
    selectedDetail.recyclingRecords.some((rec) => {
      if (rec.status !== "PENDING") return false;
      const raw = selectedDraft.recycledWeights[rec.categoryId] ?? "";
      return (
        validateRecyclableInput(raw, rec.actualCollectedWeightKg) !== null
      );
    });

  const hasPendingCategories =
    selectedDetail !== null &&
    selectedDetail.recyclingRecords.some((rec) => rec.status === "PENDING");

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="rounded-2xl border border-[#064E3B]/10 bg-white p-5 shadow-sm sm:p-6">
        <Badge>Operator Recycling</Badge>
        <h2 className="mt-2 text-xl font-bold tracking-tight text-[#064E3B] sm:text-2xl">
          Waste Sorting &amp; Recycling Processing
        </h2>
        <p className="mt-1 text-sm text-[#065F46]/80">
          Record recyclable quantities for assigned paid pickups. Non-recyclable
          weight is calculated automatically from the verified collected weight.
        </p>
      </div>

      {/* Feedback Alerts */}
      {actionSuccess && (
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#047857]/25 bg-white px-4 py-3 text-sm text-[#064E3B] shadow-sm">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#047857]" />
            <span>{actionSuccess}</span>
          </div>
          <button
            type="button"
            onClick={() => setActionSuccess(null)}
            aria-label="Dismiss success message"
            className="rounded-lg p-1 text-[#065F46]/70 hover:bg-[#ECFDF5]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {actionError && (
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          <div className="flex items-center gap-2.5">
            <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
            <span>{actionError}</span>
          </div>
          <button
            type="button"
            onClick={() => setActionError(null)}
            aria-label="Dismiss error message"
            className="rounded-lg p-1 text-red-700 hover:bg-red-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Search & Filter Bar */}
      <Card>
        <CardContent className="pt-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 sm:max-w-sm">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#065F46]/60" />
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search by request number or customer..."
                className="w-full rounded-xl border border-[#064E3B]/15 bg-[#ECFDF5]/40 py-2 pr-3 pl-9 text-sm text-[#064E3B] placeholder:text-[#065F46]/55 focus:border-[#047857] focus:bg-white focus:outline-none"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => {
                setIsLoading(true);
                setStatusFilter(e.target.value);
              }}
              aria-label="Filter by recycling status"
              className="rounded-xl border border-[#064E3B]/15 bg-white px-3 py-2 text-xs font-semibold text-[#064E3B] focus:border-[#047857] focus:outline-none"
            >
              <option value="PAID">PAID (Ready for Recycling)</option>
              <option value="COMPLETED">COMPLETED</option>
              <option value="all">All Verified Paid &amp; Completed</option>
            </select>
          </div>
        </CardContent>
      </Card>

      {isLoading ? (
        <Card>
          <CardContent className="flex items-center justify-center py-16 text-sm text-[#065F46]/80">
            <Loader2 className="mr-2 h-5 w-5 animate-spin text-[#047857]" />
            <span>Loading eligible paid collection requests...</span>
          </CardContent>
        </Card>
      ) : errorMessage ? (
        <Card>
          <CardContent className="flex items-center gap-2.5 py-10 text-sm text-red-700">
            <AlertCircle className="h-5 w-5 shrink-0 text-red-600" />
            <span>{errorMessage}</span>
          </CardContent>
        </Card>
      ) : requests.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#ECFDF5] text-[#047857]">
              <Recycle className="h-6 w-6" />
            </div>
            <p className="mt-3 text-sm font-semibold text-[#064E3B]">
              No paid requests available for recycling
            </p>
            <p className="mt-1 max-w-md text-xs text-[#065F46]/75">
              Only assigned collection requests with verified{" "}
              <span className="font-semibold">PAID</span> status appear here
              for waste sorting and recycling processing.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Assigned Eligible Requests List */}
          <div className="space-y-3 lg:col-span-4">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">
                  Assigned Requests ({requests.length})
                </CardTitle>
                <CardDescription>
                  Select a request to enter recycling weights.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-2.5">
                {requests.map((item) => {
                  const isSelected =
                    item.request.id === selectedDetail?.request.id;
                  return (
                    <button
                      key={item.request.id}
                      type="button"
                      onClick={() => {
                        setSelectedRequestId(item.request.id);
                        setActionError(null);
                      }}
                      className={`w-full rounded-xl border p-3.5 text-left transition-all ${
                        isSelected
                          ? "border-[#047857] bg-[#ECFDF5]/70 ring-1 ring-[#047857]/30"
                          : "border-[#064E3B]/10 bg-white hover:border-[#047857]/40 hover:bg-[#ECFDF5]/30"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-bold text-[#064E3B]">
                          #{item.request.requestNumber}
                        </span>
                        <Badge
                          variant={
                            STATUS_BADGE_MAP[item.request.status] ?? "outline"
                          }
                        >
                          {item.request.status}
                        </Badge>
                      </div>
                      <p className="mt-1.5 text-sm font-semibold text-[#064E3B]">
                        {item.request.customer.name}
                      </p>
                      <div className="mt-1.5 flex items-center justify-between text-[11px] text-[#065F46]/80">
                        <span>
                          {item.summary.processedCategories} /{" "}
                          {item.summary.totalCategories} processed
                        </span>
                        <span>
                          {item.request.collection?.totalActualWeightKg ??
                            item.request.actualWeightKg ??
                            0}{" "}
                          kg
                        </span>
                      </div>
                    </button>
                  );
                })}
              </CardContent>
            </Card>
          </div>

          {/* Recycling Summary Workspace */}
          <div className="lg:col-span-8">
            {selectedDetail && selectedDraft && (
              <Card>
                <CardContent className="space-y-6 p-5 sm:p-6">
                  {/* Reference Header: RECYCLING SUMMARY + Request # + Paid pill */}
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-bold tracking-widest text-[#065F46]/70 uppercase">
                        RECYCLING SUMMARY
                      </p>
                      <h3 className="mt-1 text-xl font-bold tracking-tight text-[#064E3B]">
                        {selectedDetail.request.requestNumber}
                      </h3>
                      <p className="mt-0.5 text-sm text-[#065F46]/80">
                        {selectedDetail.request.customer.name} ·{" "}
                        {selectedDetail.request.areaSnapshot.areaName}
                      </p>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                        selectedDetail.request.status === "COMPLETED"
                          ? "bg-[#064E3B]/10 text-[#064E3B]"
                          : "bg-[#ECFDF5] text-[#047857]"
                      }`}
                    >
                      <span
                        className={`h-2 w-2 rounded-full ${
                          selectedDetail.request.status === "COMPLETED"
                            ? "bg-[#064E3B]"
                            : "bg-[#047857]"
                        }`}
                      />
                      <span>
                        {selectedDetail.request.status === "COMPLETED"
                          ? "Completed"
                          : "Paid"}
                      </span>
                    </span>
                  </div>

                  {/* Structural Customer & Collection Info Box at Top */}
                  <div className="grid grid-cols-1 gap-4 rounded-2xl border border-[#064E3B]/10 bg-[#ECFDF5]/40 p-4 text-xs sm:grid-cols-2">
                    <div>
                      <p className="font-bold tracking-wider text-[#064E3B] uppercase">
                        Customer Information
                      </p>
                      <p className="mt-1.5 text-sm font-bold text-[#064E3B]">
                        {selectedDetail.request.customer.name}
                      </p>
                      <p className="mt-0.5 flex items-center gap-1.5 text-[#065F46]">
                        <Mail className="h-3.5 w-3.5 text-[#047857]" />
                        <span>{selectedDetail.request.customer.email}</span>
                      </p>
                      {selectedDetail.request.customer.phone && (
                        <p className="mt-0.5 flex items-center gap-1.5 text-[#065F46]">
                          <Phone className="h-3.5 w-3.5 text-[#047857]" />
                          <span>{selectedDetail.request.customer.phone}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <p className="font-bold tracking-wider text-[#064E3B] uppercase">
                        Collection Summary
                      </p>
                      <p className="mt-1.5 flex items-center gap-1.5 font-semibold text-[#064E3B]">
                        <MapPin className="h-3.5 w-3.5 text-[#047857]" />
                        <span>
                          {selectedDetail.request.areaSnapshot.areaName} (
                          {selectedDetail.request.areaSnapshot.city})
                        </span>
                      </p>
                      <p className="mt-0.5 text-[#065F46]">
                        {selectedDetail.request.pickupAddress}
                      </p>
                      <div className="mt-1.5 flex flex-wrap items-center gap-3 font-semibold text-[#047857]">
                        <span className="inline-flex items-center gap-1">
                          <Scale className="h-3.5 w-3.5" />
                          Actual:{" "}
                          {selectedDetail.request.collection
                            ?.totalActualWeightKg ??
                            selectedDetail.request.actualWeightKg ??
                            0}{" "}
                          kg
                        </span>
                        <span className="text-[#065F46]">
                          • {selectedDetail.summary.processedCategories}/
                          {selectedDetail.summary.totalCategories} processed
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Recycling Form */}
                  <form
                    onSubmit={handleSaveRecyclingRecord}
                    className="space-y-5"
                  >
                    {/* Grouped Category Rows Card */}
                    <div className="divide-y divide-[#064E3B]/10 rounded-2xl border border-[#064E3B]/12 bg-white">
                      {selectedDetail.recyclingRecords.map((rec) => {
                        const isProcessed = rec.status === "PROCESSED";
                        const rawInput =
                          selectedDraft.recycledWeights[rec.categoryId] ?? "";
                        const rowError = !isProcessed
                          ? validateRecyclableInput(
                              rawInput,
                              rec.actualCollectedWeightKg
                            )
                          : null;

                        let nonRecycledDisplay = "—";
                        if (isProcessed) {
                          nonRecycledDisplay = `${rec.nonRecycledWeightKg ?? 0} kg`;
                        } else if (
                          rawInput.trim() !== "" &&
                          rowError === null
                        ) {
                          const calc = cleanWeight(
                            rec.actualCollectedWeightKg - Number(rawInput)
                          );
                          nonRecycledDisplay = `${calc} kg`;
                        }

                        return (
                          <div key={rec.categoryId} className="p-4 sm:p-5">
                            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                              {/* Left: Category Name + Collected Weight */}
                              <div className="space-y-1">
                                <div className="flex items-center gap-2">
                                  <h4 className="text-sm font-bold text-[#064E3B]">
                                    {rec.categoryName}
                                  </h4>
                                  <Badge
                                    variant={isProcessed ? "default" : "amber"}
                                  >
                                    {rec.status}
                                  </Badge>
                                </div>
                                <p className="text-xs text-[#065F46]/75">
                                  {rec.actualCollectedWeightKg} kg collected
                                </p>
                                {isProcessed &&
                                  (rec.recyclingCenterName || rec.notes) && (
                                    <p className="text-[11px] text-[#065F46]/80">
                                      {rec.recyclingCenterName
                                        ? `Center: ${rec.recyclingCenterName}`
                                        : ""}
                                      {rec.recyclingCenterName && rec.notes
                                        ? " • "
                                        : ""}
                                      {rec.notes ? `Notes: ${rec.notes}` : ""}
                                    </p>
                                  )}
                              </div>

                              {/* Right: Recyclable kg (editable if PENDING) + Non-recyclable kg (read-only) */}
                              <div className="flex flex-wrap items-center gap-5 sm:justify-end">
                                <div>
                                  <label className="block text-[11px] font-medium text-[#065F46]/80">
                                    Recyclable kg
                                  </label>
                                  {isProcessed ? (
                                    <p className="mt-1.5 text-sm font-bold text-[#047857]">
                                      {rec.recycledWeightKg} kg
                                    </p>
                                  ) : (
                                    <input
                                      type="number"
                                      step="any"
                                      min="0"
                                      max={rec.actualCollectedWeightKg}
                                      value={rawInput}
                                      onChange={(e) =>
                                        updateRecyclableInput(
                                          selectedDetail.request.id,
                                          rec.categoryId,
                                          e.target.value
                                        )
                                      }
                                      placeholder="0.0"
                                      aria-label={`Recyclable kg for ${rec.categoryName}`}
                                      className="mt-1 w-28 rounded-xl border border-[#064E3B]/20 bg-white px-3 py-2 text-sm font-semibold text-[#064E3B] focus:border-[#047857] focus:outline-none"
                                    />
                                  )}
                                </div>

                                <div className="min-w-[110px]">
                                  <span className="block text-[11px] font-medium text-[#065F46]/80">
                                    Non-recyclable kg
                                  </span>
                                  <p className="mt-1.5 text-sm font-bold text-[#064E3B]">
                                    {nonRecycledDisplay}
                                  </p>
                                </div>
                              </div>
                            </div>

                            {rowError && (
                              <div className="mt-3 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-800">
                                <AlertCircle className="h-3.5 w-3.5 shrink-0 text-red-600" />
                                <span>{rowError}</span>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {/* Processing Notes & Active Recycling Center Selector (when pending items exist) */}
                    {hasPendingCategories && (
                      <div className="space-y-4">
                        <div>
                          <label className="block text-xs font-medium text-[#065F46]/85">
                            Processing notes
                          </label>
                          <textarea
                            rows={3}
                            value={selectedDraft.notes}
                            onChange={(e) =>
                              updateRequestField(selectedDetail.request.id, {
                                notes: e.target.value,
                              })
                            }
                            placeholder="Sorted for local recovery and reuse."
                            className="mt-1.5 w-full rounded-xl border border-[#064E3B]/18 bg-white px-3.5 py-2.5 text-sm text-[#064E3B] placeholder:text-[#065F46]/45 focus:border-[#047857] focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-medium text-[#065F46]/85">
                            Recycling center
                          </label>
                          <select
                            value={selectedDraft.recyclingCenterId}
                            onChange={(e) =>
                              updateRequestField(selectedDetail.request.id, {
                                recyclingCenterId: e.target.value,
                              })
                            }
                            aria-label="Recycling center"
                            className="mt-1.5 w-full rounded-xl border border-[#064E3B]/18 bg-white px-3.5 py-2.5 text-sm text-[#064E3B] focus:border-[#047857] focus:outline-none"
                          >
                            <option value="">
                              {centers.length === 0
                                ? "No active recycling centers available (Optional)"
                                : "Select a recycling center (Optional)"}
                            </option>
                            {centers.map((center) => (
                              <option key={center.id} value={center.id}>
                                {center.name}
                                {center.city ? ` (${center.city})` : ""}
                              </option>
                            ))}
                          </select>
                          {centersError ? (
                            <p className="mt-1.5 text-xs text-red-700">
                              {centersError}
                            </p>
                          ) : centers.length === 0 ? (
                            <p className="mt-1.5 text-xs text-[#065F46]/75">
                              No active recycling centers found. Activate a
                              center in Admin → Recycling Centers to select one
                              here.
                            </p>
                          ) : null}
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                          <button
                            type="submit"
                            disabled={
                              isSavingRecords || hasAnyPendingValidationError
                            }
                            className="inline-flex items-center gap-2 rounded-xl bg-[#064E3B] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#065F46] disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            {isSavingRecords ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                              <Check className="h-4 w-4 stroke-[2.5]" />
                            )}
                            <span>
                              {isSavingRecords
                                ? "Saving..."
                                : "Save recycling record"}
                            </span>
                          </button>

                          {selectedDetail.summary.allProcessed &&
                            selectedDetail.request.status !== "COMPLETED" && (
                              <button
                                type="button"
                                disabled={isCompleting}
                                onClick={() => setIsConfirmCompleteOpen(true)}
                                className="inline-flex items-center gap-2 rounded-xl bg-[#047857] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#064E3B] disabled:opacity-50"
                              >
                                <CheckCircle2 className="h-4 w-4" />
                                <span>Mark as Completed</span>
                              </button>
                            )}
                        </div>
                      </div>
                    )}

                    {/* Completion Bar once all categories are PROCESSED */}
                    {!hasPendingCategories &&
                      selectedDetail.request.status !== "COMPLETED" && (
                        <div className="flex flex-col justify-between gap-3 rounded-2xl border border-[#064E3B]/15 bg-[#ECFDF5]/60 p-4 sm:flex-row sm:items-center">
                          <div className="text-xs text-[#065F46]">
                            <p className="font-bold text-[#064E3B]">
                              All Categories Processed
                            </p>
                            <p className="mt-0.5">
                              Every waste category in this request has status
                              PROCESSED. You can now mark this request as
                              COMPLETED.
                            </p>
                          </div>

                          <button
                            type="button"
                            disabled={
                              !selectedDetail.summary.allProcessed ||
                              isCompleting
                            }
                            onClick={() => setIsConfirmCompleteOpen(true)}
                            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#064E3B] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#065F46] disabled:opacity-50"
                          >
                            <CheckCircle2 className="h-4 w-4" />
                            <span>Mark as Completed</span>
                          </button>
                        </div>
                      )}
                  </form>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      )}

      {/* Confirmation Dialog for Request Completion */}
      {isConfirmCompleteOpen && selectedDetail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#064E3B]/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl border border-[#064E3B]/15 bg-white p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-[#064E3B]">
              Mark Request as Completed
            </h3>
            <p className="mt-2 text-sm text-[#065F46]/90">
              All {selectedDetail.summary.totalCategories} categories for
              request{" "}
              <span className="font-mono font-bold">
                #{selectedDetail.request.requestNumber}
              </span>{" "}
              have been processed. Confirm completion to update the request
              status to <span className="font-semibold">COMPLETED</span>?
            </p>

            <div className="mt-5 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setIsConfirmCompleteOpen(false)}
                disabled={isCompleting}
                className="rounded-xl border border-[#064E3B]/15 px-4 py-2 text-xs font-semibold text-[#064E3B] hover:bg-[#ECFDF5]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => void handleConfirmComplete()}
                disabled={isCompleting}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#064E3B] px-4 py-2 text-xs font-semibold text-white hover:bg-[#065F46] disabled:opacity-60"
              >
                {isCompleting && (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                )}
                <span>
                  {isCompleting ? "Completing..." : "Confirm Completion"}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
