import { getAuthTokenCookie, removeAuthTokenCookie } from "./cookies";
import { ApiEndpoint } from "./summaryApi";

const BASE_ORIGIN = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"
).replace(/\/api\/auren\/?$/, "").replace(/\/$/, "");

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

interface RequestOptions {
  data?: unknown;
  params?: Record<string, string | number | boolean | undefined>;
  headers?: HeadersInit;
  skipAuthRedirect?: boolean;
}

export async function apiClient<T>(
  endpoint: ApiEndpoint,
  options: RequestOptions = {}
): Promise<T> {
  const { data, params, headers, skipAuthRedirect } = options;

  let fullUrl = `${BASE_ORIGIN}${endpoint.url}`;

  if (params) {
    const searchParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        searchParams.append(key, String(value));
      }
    });
    const queryString = searchParams.toString();
    if (queryString) fullUrl += `?${queryString}`;
  }

  const token = getAuthTokenCookie();
  const isFormData =
    typeof FormData !== "undefined" && data instanceof FormData;

  const requestHeaders: HeadersInit = {
    ...(isFormData ? {} : { "Content-Type": "application/json" }),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...headers,
  };

  const body =
    data === undefined
      ? undefined
      : isFormData
      ? (data as FormData)
      : JSON.stringify(data);

  const response = await fetch(fullUrl, {
    method: endpoint.method,
    headers: requestHeaders,
    body,
    credentials: "include",
  });

  let responseJson: Record<string, unknown> = {};
  try {
    responseJson = await response.json();
  } catch {
    // Non-JSON response fallback
  }

  if (!response.ok) {
    const message =
      (typeof responseJson.message === "string" && responseJson.message) ||
      "Something went wrong. Please try again.";

    const isInvalidAuth =
      response.status === 401 ||
      (response.status === 403 && message === "Invalid Token");

    if (isInvalidAuth && !skipAuthRedirect && typeof window !== "undefined") {
      removeAuthTokenCookie();
      localStorage.removeItem("auren_user");
      if (!window.location.pathname.startsWith("/login")) {
        (window as Window).location.href = "/login";
      }
    }

    throw new ApiError(message, response.status);
  }

  return responseJson as T;
}