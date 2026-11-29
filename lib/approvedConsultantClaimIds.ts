/**
 * Browser helper for the public directory. The route returns consultant
 * ids only. Personal details on a claim are not included.
 */
export async function loadApprovedClaimedConsultantIds(): Promise<string[]> {
  try {
    const response = await fetch("/api/consultant-claims/approved", {
      cache: "no-store",
    });

    if (!response.ok) {
      console.error(
        "Load approved consultant claims error:",
        response.status
      );
      return [];
    }

    const body: unknown = await response.json();

    if (!body || typeof body !== "object" || !("consultantIds" in body)) {
      return [];
    }

    const ids = (body as { consultantIds: unknown }).consultantIds;

    if (!Array.isArray(ids)) {
      return [];
    }

    return ids.filter(
      (id): id is string => typeof id === "string" && id.length > 0
    );
  } catch (error) {
    console.error("Load approved consultant claims error:", error);
    return [];
  }
}
