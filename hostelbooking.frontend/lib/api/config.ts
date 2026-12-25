export const API_BASE_URL =
    typeof window === "undefined"
        ? process.env.API_URL ?? "http://localhost:5000/api" // on the Next.js server
        : "/api"; // in the browser