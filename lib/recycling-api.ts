import type {
  PickupRequestRecord,
  RecyclingRecordItem,
} from "./pickup-requests-api";

export interface ActiveRecyclingCenter {
  id: string;
  name: string;
  city?: string;
  address?: string;
  status: "active" | "inactive";
}

export interface OperatorRecyclingSummary {
  totalCategories: number;
  processedCategories: number;
  pendingCategories: number;
  allProcessed: boolean;
}

export interface OperatorRecyclingDetail {
  request: PickupRequestRecord;
  recyclingRecords: RecyclingRecordItem[];
  summary: OperatorRecyclingSummary;
}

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

export async function fetchOperatorRecyclingRequests(params?: {
  search?: string;
  status?: string;
}): Promise<OperatorRecyclingDetail[]> {
  const query = new URLSearchParams();
  if (params?.search?.trim()) {
    query.set("search", params.search.trim());
  }
  if (params?.status && params.status !== "all") {
    query.set("status", params.status);
  }

  const qs = query.toString();
  const res = await fetch(
    `${API_BASE}/operator/recycling${qs ? `?${qs}` : ""}`,
    {
      method: "GET",
      credentials: "include",
      cache: "no-store",
    }
  );

  const data = await parseResponse<{ requests: OperatorRecyclingDetail[] }>(
    res
  );
  return data.requests;
}

export async function fetchOperatorRecyclingDetail(
  requestId: string
): Promise<OperatorRecyclingDetail> {
  const res = await fetch(`${API_BASE}/operator/recycling/${requestId}`, {
    method: "GET",
    credentials: "include",
    cache: "no-store",
  });

  return parseResponse<OperatorRecyclingDetail>(res);
}

export async function fetchActiveRecyclingCenters(): Promise<
  ActiveRecyclingCenter[]
> {
  const res = await fetch(`${API_BASE}/operator/recycling/centers`, {
    method: "GET",
    credentials: "include",
    cache: "no-store",
  });

  const data = await parseResponse<{ centers: ActiveRecyclingCenter[] }>(res);
  return data.centers;
}

export async function processCategoryRecycling(
  requestId: string,
  categoryId: string,
  payload: {
    recycledWeightKg: number;
    nonRecycledWeightKg?: number;
    recyclingCenterId?: string;
    notes?: string;
  }
): Promise<OperatorRecyclingDetail> {
  const res = await fetch(
    `${API_BASE}/operator/recycling/${requestId}/categories/${categoryId}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(payload),
    }
  );

  return parseResponse<OperatorRecyclingDetail>(res);
}

export async function completeOperatorRecyclingRequest(
  requestId: string
): Promise<OperatorRecyclingDetail> {
  const res = await fetch(
    `${API_BASE}/operator/recycling/${requestId}/complete`,
    {
      method: "PATCH",
      credentials: "include",
    }
  );

  return parseResponse<OperatorRecyclingDetail>(res);
}

export async function fetchAdminRecyclingRecords(): Promise<
  OperatorRecyclingDetail[]
> {
  const res = await fetch(`${API_BASE}/admin/recycling`, {
    method: "GET",
    credentials: "include",
    cache: "no-store",
  });

  const data = await parseResponse<{ records: OperatorRecyclingDetail[] }>(res);
  return data.records;
}
