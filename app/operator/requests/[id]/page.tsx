"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  Calendar,
  Clock,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Tags,
} from "lucide-react";
import {
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/app/components/ui/card";
import { RequestTimeline } from "@/app/components/pickup/RequestTimeline";
import {
  fetchOperatorPickupRequestById,
  type PickupRequestRecord,
} from "@/lib/pickup-requests-api";

function OperatorRequestDetailsContent() {
  const params = useParams<{ id: string }>();
  const requestId = params?.id ?? "";
  const [request, setRequest] = useState<PickupRequestRecord | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!requestId) return;
    let isCancelled = false;

    fetchOperatorPickupRequestById(requestId)
      .then((data) => {
        if (!isCancelled) {
          setRequest(data);
          setErrorMessage(null);
        }
      })
      .catch((error: unknown) => {
        if (!isCancelled) {
          setErrorMessage(
            error instanceof Error
              ? error.message
              : "Unable to load assigned collection request details."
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
  }, [requestId]);

  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/operator/requests"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#047857] transition-colors hover:text-[#064E3B]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to My Assigned Requests</span>
        </Link>
      </div>

      {isLoading ? (
        <Card>
          <CardContent className="flex items-center justify-center py-16 text-sm text-[#065F46]/80">
            <Loader2 className="mr-2 h-5 w-5 animate-spin text-[#047857]" />
            <span>Loading assigned request details...</span>
          </CardContent>
        </Card>
      ) : errorMessage || !request ? (
        <Card>
          <CardContent className="flex items-center gap-2.5 py-10 text-sm text-red-700">
            <AlertCircle className="h-5 w-5 shrink-0 text-red-600" />
            <span>{errorMessage ?? "Assigned request not found."}</span>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          <Card>
            <CardHeader className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <Badge>Request #{request.requestNumber}</Badge>
                <CardTitle className="mt-2 text-xl">
                  Assigned Pickup Request Details
                </CardTitle>
                <CardDescription>
                  Created on {new Date(request.createdAt).toLocaleString()}
                </CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="blue">{request.status}</Badge>
                <Badge variant="outline">{request.paymentStatus}</Badge>
              </div>
            </CardHeader>

            <CardContent className="space-y-6">
              <RequestTimeline request={request} />

              {/* Customer & Pickup Details */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-[#064E3B]/10 bg-[#ECFDF5]/40 p-4 text-xs">
                  <h4 className="font-bold tracking-wider text-[#064E3B] uppercase">
                    Customer Information
                  </h4>
                  <p className="mt-2 text-sm font-bold text-[#064E3B]">
                    {request.customer.name}
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-[#065F46]">
                    <Mail className="h-3.5 w-3.5 text-[#047857]" />
                    <span>{request.customer.email}</span>
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-[#065F46]">
                    <Phone className="h-3.5 w-3.5 text-[#047857]" />
                    <span>{request.customer.phone || "Not provided"}</span>
                  </p>
                </div>

                <div className="rounded-xl border border-[#064E3B]/10 bg-[#ECFDF5]/40 p-4 text-xs">
                  <h4 className="font-bold tracking-wider text-[#064E3B] uppercase">
                    Pickup Address &amp; Schedule
                  </h4>
                  <p className="mt-2 flex items-center gap-1.5 font-semibold text-[#064E3B]">
                    <MapPin className="h-3.5 w-3.5 text-[#047857]" />
                    <span>
                      {request.areaSnapshot.areaName} (
                      {request.areaSnapshot.city})
                    </span>
                  </p>
                  <p className="mt-1 text-[#065F46]">
                    {request.pickupAddress}
                  </p>
                  <p className="mt-1.5 flex items-center gap-1.5 text-[#065F46]">
                    <Calendar className="h-3.5 w-3.5 text-[#047857]" />
                    <span>{request.preferredDate}</span>
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-[#065F46]">
                    <Clock className="h-3.5 w-3.5 text-[#047857]" />
                    <span>{request.timeSlot}</span>
                  </p>
                </div>
              </div>

              {request.instructions && (
                <div className="rounded-xl border border-[#064E3B]/10 bg-white px-4 py-3 text-xs text-[#065F46]">
                  <span className="font-bold text-[#064E3B]">
                    Customer Instructions:
                  </span>{" "}
                  {request.instructions}
                </div>
              )}

              {/* Saved Waste Categories & Price Snapshots */}
              <div>
                <h4 className="mb-2 text-xs font-bold tracking-wider text-[#065F46]/75 uppercase">
                  Waste Categories (Saved Price Snapshots)
                </h4>
                <div className="divide-y divide-[#064E3B]/10 rounded-xl border border-[#064E3B]/10">
                  {request.items.map((item) => {
                    const img = item.wasteImageUrl || item.categoryImage;
                    return (
                      <div
                        key={item.categoryId}
                        className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center"
                      >
                        <div className="flex items-center gap-3">
                          {img ? (
                            <img
                              src={img}
                              alt={item.categoryName}
                              className="h-14 w-14 rounded-xl object-cover ring-1 ring-[#064E3B]/10"
                            />
                          ) : (
                            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#ECFDF5] text-[#047857]">
                              <Tags className="h-6 w-6" />
                            </div>
                          )}
                          <div>
                            <p className="text-sm font-bold text-[#064E3B]">
                              {item.categoryName}
                            </p>
                            <p className="text-xs text-[#065F46]/80">
                              Estimated Weight: {item.estimatedWeightKg} kg •
                              Saved Rate: ${item.pricePerKg} / kg
                            </p>
                            {item.description && (
                              <p className="mt-0.5 text-xs text-[#065F46]/75">
                                {item.description}
                              </p>
                            )}
                          </div>
                        </div>

                        <p className="text-sm font-bold text-[#064E3B]">
                          ${item.estimatedFee.toFixed(2)}
                        </p>
                      </div>
                    );
                  })}

                  <div className="flex items-center justify-between bg-[#ECFDF5]/60 p-4">
                    <span className="text-xs font-semibold text-[#065F46]">
                      Total Estimated Fee ({request.totalEstimatedWeightKg} kg)
                    </span>
                    <span className="text-lg font-bold text-[#047857]">
                      ${request.totalEstimatedFee.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

export default function OperatorRequestDetailsPage() {
  return (
    <Suspense fallback={null}>
      <OperatorRequestDetailsContent />
    </Suspense>
  );
}
