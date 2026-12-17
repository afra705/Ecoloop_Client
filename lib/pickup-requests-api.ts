export type PickupRequestStatus =
  | "REQUESTED"
  | "APPROVED"
  | "REJECTED"
  | "ASSIGNED"
  | "SCHEDULED"
  | "COLLECTED"
  | "COMPLETED"
  | "CANCELLED";

export type PaymentStatus = "UNPAID" | "PAID";

export interface PickupRequestItem {
  categoryId: string;
  categoryName: string;
  categoryImage: string;
  estimatedWeightKg: number;
  pricePerKg: number;
  estimatedFee: number;
  description?: string;
  wasteImageUrl?: string;
}

export interface AssignedOperatorSnapshot {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
}

export interface AdminActionSnapshot {
  id: string;
  name: string;
  email: string;
  at: string;
}

export interface PickupRequestTimelineEntry {
  action: string;
  actorId: string;
  actorName: string;
  actorRole: string;
  note?: string;
  timestamp: string;
}

export interface PickupRequestRecord {
  id: string;
  requestNumber: string;
  customerId: string;
  customer: {
    id: string;
    name: string;
    email: string;
    phone?: string | null;
  };
  items: PickupRequestItem[];
  totalEstimatedWeightKg: number;
  totalEstimatedFee: number;
  areaSnapshot: {
    areaId: string;
    areaName: string;
    city: string;
    description: string;
  };
  pickupAddress: string;
  preferredDate: string;
  timeSlot: string;
  instructions?: string;
  status: PickupRequestStatus;
  paymentStatus: PaymentStatus;
  operatorId?: string;
  assignedOperator?: AssignedOperatorSnapshot;
  approvedBy?: AdminActionSnapshot;
  rejectedBy?: AdminActionSnapshot;
  rejectionReason?: string;
  timeline?: PickupRequestTimelineEntry[];
  createdAt: string;
  updatedAt: string;
}

export interface AdminRequestsPagination {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface CreatePickupRequestPayload {
  items: Array<{
    categoryId: string;
    estimatedWeightKg: number;
    description?: string;
    wasteImageUrl?: string;
  }>;
  areaId: string;
  pickupAddress: string;
  preferredDate: string;
  timeSlot: string;
  instructions?: string;
}

export const PICKUP_TIME_SLOTS = [
  "08:00 AM - 11:00 AM",
  "11:00 AM - 02:00 PM",
  "02:00 PM - 05:00 PM",
  "05:00 PM - 08:00 PM",
] as const;

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000/api/v1";

async function parseResponse<T>(res: Response): Promise<T> {
  const payload = (await res.json().catch(() => null)) as {
    success?: boolean;
    message?: string;
    data?: T;
  } | null;

  if (!res.ok || !payload?.success) {
    throw new Error(payload?.message ?? "Request failed. Please try again.");
  }

  return payload.data as T;
}

export async function uploadWasteItemImage(file: File): Promise<string> {
  const formData = new FormData();
  formData.append("image", file);

  const res = await fetch(`${API_BASE}/uploads/image`, {
    method: "POST",
    credentials: "include",
    body: formData,
  });

  const data = await parseResponse<{ imageUrl: string }>(res);
  return data.imageUrl;
}

export async function createPickupRequest(
  input: CreatePickupRequestPayload
): Promise<PickupRequestRecord> {
  const res = await fetch(`${API_BASE}/pickup-requests`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(input),
  });

  const data = await parseResponse<{ request: PickupRequestRecord }>(res);
  return data.request;
}

export async function fetchMyPickupRequests(): Promise<PickupRequestRecord[]> {
  const res = await fetch(`${API_BASE}/pickup-requests/my`, {
    method: "GET",
    credentials: "include",
    cache: "no-store",
  });

  const data = await parseResponse<{ requests: PickupRequestRecord[] }>(res);
  return data.requests;
}

export async function fetchMyPickupRequestById(
  id: string
): Promise<PickupRequestRecord> {
  const res = await fetch(`${API_BASE}/pickup-requests/${id}`, {
    method: "GET",
    credentials: "include",
    cache: "no-store",
  });

  const data = await parseResponse<{ request: PickupRequestRecord }>(res);
  return data.request;
}

export async function fetchAdminPickupRequests(params?: {
  search?: string;
  status?: string;
  paymentStatus?: string;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
}): Promise<{
  requests: PickupRequestRecord[];
  pagination: AdminRequestsPagination;
}> {
  const query = new URLSearchParams();
  if (params?.search?.trim()) {
    query.set("search", params.search.trim());
  }
  if (params?.status && params.status !== "all") {
    query.set("status", params.status);
  }
  if (params?.paymentStatus && params.paymentStatus !== "all") {
    query.set("paymentStatus", params.paymentStatus);
  }
  if (params?.page) {
    query.set("page", String(params.page));
  }
  if (params?.limit) {
    query.set("limit", String(params.limit));
  }
  if (params?.sortBy) {
    query.set("sortBy", params.sortBy);
  }
  if (params?.sortOrder) {
    query.set("sortOrder", params.sortOrder);
  }

  const qs = query.toString();
  const url = `${API_BASE}/admin/requests${qs ? `?${qs}` : ""}`;

  const res = await fetch(url, {
    method: "GET",
    credentials: "include",
    cache: "no-store",
  });

  return parseResponse<{
    requests: PickupRequestRecord[];
    pagination: AdminRequestsPagination;
  }>(res);
}

export async function fetchAdminPickupRequestById(
  id: string
): Promise<PickupRequestRecord> {
  const res = await fetch(`${API_BASE}/admin/requests/${id}`, {
    method: "GET",
    credentials: "include",
    cache: "no-store",
  });

  const data = await parseResponse<{ request: PickupRequestRecord }>(res);
  return data.request;
}

export async function approveAdminPickupRequest(
  id: string,
  operatorId: string
): Promise<PickupRequestRecord> {
  const res = await fetch(`${API_BASE}/admin/requests/${id}/approve`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ operatorId }),
  });

  const data = await parseResponse<{ request: PickupRequestRecord }>(res);
  return data.request;
}

export async function rejectAdminPickupRequest(
  id: string,
  reason: string
): Promise<PickupRequestRecord> {
  const res = await fetch(`${API_BASE}/admin/requests/${id}/reject`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ reason }),
  });

  const data = await parseResponse<{ request: PickupRequestRecord }>(res);
  return data.request;
}

export async function reassignAdminPickupRequest(
  id: string,
  operatorId: string
): Promise<PickupRequestRecord> {
  const res = await fetch(`${API_BASE}/admin/requests/${id}/reassign`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ operatorId }),
  });

  const data = await parseResponse<{ request: PickupRequestRecord }>(res);
  return data.request;
}

export async function deleteAdminPickupRequest(
  id: string
): Promise<{ deletedId: string }> {
  const res = await fetch(`${API_BASE}/admin/requests/${id}`, {
    method: "DELETE",
    credentials: "include",
  });

  return parseResponse<{ deletedId: string }>(res);
}

export async function fetchOperatorPickupRequests(params?: {
  search?: string;
  status?: string;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
}): Promise<{
  requests: PickupRequestRecord[];
  pagination: AdminRequestsPagination;
}> {
  const query = new URLSearchParams();
  if (params?.search?.trim()) {
    query.set("search", params.search.trim());
  }
  if (params?.status && params.status !== "all") {
    query.set("status", params.status);
  }
  if (params?.page) {
    query.set("page", String(params.page));
  }
  if (params?.limit) {
    query.set("limit", String(params.limit));
  }
  if (params?.sortBy) {
    query.set("sortBy", params.sortBy);
  }
  if (params?.sortOrder) {
    query.set("sortOrder", params.sortOrder);
  }

  const qs = query.toString();
  const url = `${API_BASE}/operator/requests${qs ? `?${qs}` : ""}`;

  const res = await fetch(url, {
    method: "GET",
    credentials: "include",
    cache: "no-store",
  });

  return parseResponse<{
    requests: PickupRequestRecord[];
    pagination: AdminRequestsPagination;
  }>(res);
}

export async function fetchOperatorPickupRequestById(
  id: string
): Promise<PickupRequestRecord> {
  const res = await fetch(`${API_BASE}/operator/requests/${id}`, {
    method: "GET",
    credentials: "include",
    cache: "no-store",
  });

  const data = await parseResponse<{ request: PickupRequestRecord }>(res);
  return data.request;
}
