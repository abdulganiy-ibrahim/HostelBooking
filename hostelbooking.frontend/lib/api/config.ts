const serverApiUrl = process.env.API_URL ?? "http://localhost:5000";

// Browser: same-origin /api, which Next.js proxies. Server components: call the API directly.
export const API_BASE_URL = typeof window === "undefined" ? `${serverApiUrl}/api` : "/api";