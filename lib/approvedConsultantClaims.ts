import { cache } from "react";
import { getSupabaseAdmin } from "@/lib/supabaseAdmin";

/**
 * Consultant ids with an approved claim. Server only: this reads through
 * the service role and returns ids, never names, emails, or messages.
 * Do not import this file from a client component.
 *
 * An empty list means the lookup failed. Callers then keep the previous
 * fallback and still show static profiles.
 */
export const listApprovedClaimedConsultantIds = cache(
  async (): Promise<string[]> => {
    try {
      const admin = getSupabaseAdmin();

      if (!admin) {
        console.error(
          "Load approved consultant claims error: SUPABASE_SERVICE_ROLE_KEY is not configured."
        );
        return [];
      }

      const { data, error } = await admin
        .from("consultant_claims")
        .select("consultant_id")
        .eq("status", "approved");

      if (error) {
        console.error("Load approved consultant claims error:", error);
        return [];
      }

      return (data ?? [])
        .map((row) => row.consultant_id)
        .filter((id): id is string => typeof id === "string" && id.length > 0);
    } catch (error) {
      console.error("Load approved consultant claims error:", error);
      return [];
    }
  }
);
