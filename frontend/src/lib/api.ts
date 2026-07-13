import { fallbackContent } from "./fallback-data";
import type { Content, ReservationPayload } from "./types";

export const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api";

/**
 * Fetch all landing-page content from the Laravel API. Falls back to bundled
 * static data if the backend is unreachable, so the site always renders.
 */
export async function getContent(): Promise<Content> {
  try {
    const res = await fetch(`${API_URL}/content`, {
      // Revalidate every 60s in production; instant during dev.
      next: { revalidate: 60 },
    });
    if (!res.ok) throw new Error(`API responded ${res.status}`);
    return (await res.json()) as Content;
  } catch {
    return fallbackContent;
  }
}

export interface ReservationResult {
  ok: boolean;
  message: string;
  errors?: Record<string, string[]>;
}

/** Submit a reservation to the Laravel API (client-side). */
export async function createReservation(
  payload: ReservationPayload,
): Promise<ReservationResult> {
  try {
    const res = await fetch(`${API_URL}/reservations`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    });

    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      return {
        ok: false,
        message: data.message ?? "Something went wrong. Please try again.",
        errors: data.errors,
      };
    }

    return { ok: true, message: data.message ?? "Reservation received!" };
  } catch {
    return {
      ok: false,
      message:
        "Couldn't reach the reservation service. Please make sure the API is running.",
    };
  }
}
