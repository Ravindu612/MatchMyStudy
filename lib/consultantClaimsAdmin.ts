import type { SupabaseClient } from "@supabase/supabase-js";
import { readBearerSession } from "@/lib/account/session";
import { consultants } from "@/data/consultants";
import { getSupabaseAdmin } from "@/lib/supabaseAdmin";

/**
 * Admin review of consultant claims. Server only. Uses the service role
 * after checking profiles.role = admin. Do not import from client code.
 */

const CLAIM_ID =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const CONSULTANT_ID = /^[A-Za-z0-9_-]{1,80}$/;

const CLAIM_COLUMNS =
  "id, consultant_id, consultant_name, name, email, phone, company_role, message, status, created_at";

export type ConsultantClaimRecord = {
  id: string;
  consultant_id: string | null;
  consultant_name: string | null;
  name: string | null;
  email: string | null;
  phone: string | null;
  company_role: string | null;
  message: string | null;
  status: string | null;
  created_at: string;
};

export type AdminGate =
  | { ok: true; admin: SupabaseClient }
  | { ok: false; status: number; message: string };

export function parseClaimId(value: unknown): string | null {
  return typeof value === "string" && CLAIM_ID.test(value) ? value : null;
}

export function parseConsultantId(value: unknown): string | null {
  return typeof value === "string" && CONSULTANT_ID.test(value) ? value : null;
}

export async function requireClaimsAdmin(request: Request): Promise<AdminGate> {
  const session = await readBearerSession(request);

  if (!session.ok) {
    return {
      ok: false,
      status: session.status,
      message: session.message,
    };
  }

  const admin = getSupabaseAdmin();

  if (!admin) {
    return {
      ok: false,
      status: 503,
      message: "Claim review is not available right now.",
    };
  }

  const { data: profile, error } = await admin
    .from("profiles")
    .select("role")
    .eq("id", session.user.id)
    .maybeSingle();

  if (error) {
    console.error("Admin claim profile check failed:", error);
    return {
      ok: false,
      status: 503,
      message: "Claim review is not available right now.",
    };
  }

  if (profile?.role !== "admin") {
    return {
      ok: false,
      status: 403,
      message: "You do not have permission to access this page.",
    };
  }

  return { ok: true, admin };
}

export async function listConsultantClaims(
  admin: SupabaseClient
): Promise<ConsultantClaimRecord[]> {
  const { data, error } = await admin
    .from("consultant_claims")
    .select(CLAIM_COLUMNS)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Get consultant claims error:", error);
    throw new Error("Could not load claim requests.");
  }

  return (data ?? []) as ConsultantClaimRecord[];
}

export async function approveConsultantClaim(
  admin: SupabaseClient,
  claimId: string,
  consultantId: string
) {
  const { data: existingClaim, error: getClaimError } = await admin
    .from("consultant_claims")
    .select("id, claimant_id")
    .eq("id", claimId)
    .maybeSingle();

  if (getClaimError) {
    console.error("Get claim before approval error:", getClaimError);
    throw new Error("Could not approve the claim.");
  }

  if (!existingClaim) {
    throw new Error("Could not approve the claim.");
  }

  if (!existingClaim.claimant_id) {
    throw new Error("This claim does not have a claimant ID.");
  }

  const claimantId = existingClaim.claimant_id;
  const manualConsultant = consultants.find((c) => c.id === consultantId);

  // A hand-written profile is copied into the consultants table, or the
  // existing row is marked claimed. A profile that already lives in the
  // database is only updated.
  if (manualConsultant) {
    const { data: existingConsultant, error: findError } = await admin
      .from("consultants")
      .select("id, slug")
      .eq("slug", manualConsultant.slug)
      .maybeSingle();

    if (findError) {
      console.error("Find existing consultant error:", findError);
      throw new Error("Could not approve the claim.");
    }

    if (!existingConsultant) {
      const { error: insertError } = await admin.from("consultants").insert({
        slug: manualConsultant.slug,
        name: manualConsultant.name,
        logo: manualConsultant.logo,
        banner: manualConsultant.banner,
        verified: manualConsultant.verified,
        rating: manualConsultant.rating,
        reviews: manualConsultant.reviews,
        city: manualConsultant.city,
        country: manualConsultant.country,
        home_country: manualConsultant.homeCountry,
        destination_countries: manualConsultant.destinationCountries,
        services: manualConsultant.services,
        partner_universities: manualConsultant.partnerUniversities,
        phone: manualConsultant.phone,
        email: manualConsultant.email,
        website: manualConsultant.website,
        address: manualConsultant.address,
        contact_person: manualConsultant.contactPerson,
        maps: manualConsultant.maps,
        facebook: manualConsultant.facebook,
        instagram: manualConsultant.instagram,
        linkedin: manualConsultant.linkedin,
        youtube: manualConsultant.youtube,
        established: manualConsultant.established,
        description: manualConsultant.description,
        gallery: manualConsultant.gallery,
        claimed: true,
        owner_id: claimantId,
        created_by_consultant: false,
        is_pro: false,
      });

      if (insertError) {
        console.error(
          "Create consultant after claim approval error:",
          insertError
        );
        throw new Error("Could not approve the claim.");
      }
    } else {
      const { error: updateError } = await admin
        .from("consultants")
        .update({
          claimed: true,
          owner_id: claimantId,
        })
        .eq("id", existingConsultant.id);

      if (updateError) {
        console.error("Update claimed consultant error:", updateError);
        throw new Error("Could not approve the claim.");
      }
    }
  } else {
    const { data: consultant, error: consultantError } = await admin
      .from("consultants")
      .update({
        claimed: true,
        owner_id: claimantId,
      })
      .eq("id", consultantId)
      .select("id");

    if (consultantError) {
      console.error("Update consultant claim error:", consultantError);
      throw new Error("Could not approve the claim.");
    }

    if (!consultant || consultant.length === 0) {
      throw new Error("Could not approve the claim.");
    }
  }

  const { data: updatedClaim, error: claimError } = await admin
    .from("consultant_claims")
    .update({ status: "approved" })
    .eq("id", claimId)
    .select("id");

  if (claimError || !updatedClaim || updatedClaim.length === 0) {
    console.error("Approve claim error:", claimError);
    throw new Error("Could not approve the claim.");
  }
}

export async function rejectConsultantClaim(
  admin: SupabaseClient,
  claimId: string
) {
  const { data, error } = await admin
    .from("consultant_claims")
    .update({ status: "rejected" })
    .eq("id", claimId)
    .select("id");

  if (error) {
    console.error("Reject claim error:", error);
    throw new Error("Could not reject the claim.");
  }

  if (!data || data.length === 0) {
    throw new Error("Could not reject the claim.");
  }
}
