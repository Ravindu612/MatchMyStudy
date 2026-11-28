import { supabase } from "./supabase";
import type { Consultant } from "@/types/consultant";
import { consultants } from "@/data/consultants";
import { getCurrentUser } from "@/lib/auth";

export async function getConsultants() {
  const { data, error } = await supabase
    .from("consultants")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error(error);
    return [];
  }

  return data;
}

export async function getConsultantBySlug(slug: string) {
  const { data, error } = await supabase
    .from("consultants")
    .select("*")
    .eq("slug", slug)
    .single();

  if (error) {
    return null;
  }

  return data;
}

export async function saveConsultant(consultant: any) {
  const { data, error } = await supabase
    .from("consultants")
    .insert([
      {
        id: consultant.id,
        slug: consultant.slug,
        name: consultant.name,

        logo: consultant.logo,
        banner: consultant.banner,

        verified: false,
        rating: 0,
        reviews: 0,

        city: consultant.city,
        country: consultant.country,
        home_country: consultant.homeCountry,

        destination_countries:
          consultant.destinationCountries,

        services:
          consultant.services,

        partner_universities:
          consultant.partnerUniversities,

        phone: consultant.phone,
        email: consultant.email,
        website: consultant.website,

        address: consultant.address,
        established: consultant.established,
        description: consultant.description,

        gallery: consultant.gallery,

        contact_person:
          consultant.contactPerson,

        maps: consultant.maps,
        facebook: consultant.facebook,
        instagram: consultant.instagram,
        linkedin: consultant.linkedin,
        youtube: consultant.youtube,

        featured: false,
        approved: false,
        created_by_consultant: true,
        is_pro: false,
      },
    ])
    .select()
    .single();

  if (error) {
    console.error("Save consultant error:", error);
    throw error;
  }

  return data;
}

export async function updateConsultant(
  id: string,
  updates: Record<string, any>
) {
  const { data, error } = await supabase
    .from("consultants")
    .update(updates)
    .eq("id", id)
    .select("*");

  if (error) {
    console.error("Update consultant error:", error);
    throw error;
  }

  console.log("UPDATED ROWS:", data);

  if (!data || data.length === 0) {
    throw new Error(
      "The update request succeeded, but no consultant row was updated."
    );
  }

  return data[0];
}

export async function deleteConsultant(id: string) {
  const { data, error } = await supabase
    .from("consultants")
    .delete()
    .eq("id", id)
    .select("id");

  if (error) {
    console.error("Delete consultant error:", error);
    throw error;
  }

  if (!data || data.length === 0) {
    throw new Error(
      "The delete request succeeded, but no consultant row was deleted."
    );
  }

  return data[0];
}

export async function submitConsultantClaim(claim: {
  consultantId: string;
  consultantName: string;
  name: string;
  email: string;
  phone: string;
  companyRole: string;
  message: string;
}) {
  const user = await getCurrentUser();

if (!user) {
  throw new Error(
    "You must be logged in to submit a claim."
  );
}
  const { data, error } = await supabase
    .from("consultant_claims")
    .insert([
      {
        consultant_id: claim.consultantId,
        consultant_name: claim.consultantName,
        name: claim.name,
        email: claim.email,
        phone: claim.phone,
        company_role: claim.companyRole,
        message: claim.message,
        status: "pending",
        claimant_id: user.id,
      },
    ])
    .select()
    .single();

  if (error) {
    console.error("Submit claim error:", error);
    throw error;
  }

  return data;
}

export async function getClaimForConsultant(
  consultantId: string
) {
  // The signed-in person only. Row level security also hides other people's claims.
  const user = await getCurrentUser();

  if (!user) {
    return null;
  }

  const { data, error } = await supabase
    .from("consultant_claims")
    .select("*")
    .eq("consultant_id", consultantId)
    .eq("claimant_id", user.id)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) {
    console.error(
      "Get consultant claim error:",
      error
    );

    return null;
  }

  return data;
}

export async function cancelConsultantPro(
  consultantId: string
) {
  // Get the currently logged-in user
  const {
    data: { session },
    error: sessionError,
  } = await supabase.auth.getSession();

  if (sessionError) {
    console.error(
      "Get session error:",
      sessionError
    );

    throw sessionError;
  }

  if (!session?.access_token) {
    throw new Error(
      "You must be logged in to cancel your Pro subscription."
    );
  }

  // Ask our secure server API to cancel
  // the Stripe subscription at the end
  // of the current billing period.
  const response = await fetch(
    "/api/stripe/cancel-subscription",
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.access_token}`,
      },

      body: JSON.stringify({
        consultantId,
      }),
    }
  );

  const result = await response.json();

  if (!response.ok) {
    console.error(
      "Cancel subscription API error:",
      result
    );

    throw new Error(
      result?.error ||
        "Could not cancel the Pro subscription."
    );
  }

  return result;
}
/*
 * Convert a Supabase `consultants` row into the Consultant
 * shape the profile components use. Shared by the server
 * page (first render) and the client component (refresh).
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function mapDbConsultant(dbConsultant: any): Consultant {
  return {
    id: dbConsultant.id,
    slug: dbConsultant.slug,
    name: dbConsultant.name,
    createdByConsultant: dbConsultant.created_by_consultant ?? true,
    isPro: dbConsultant.is_pro ?? false,
    ownerId: dbConsultant.owner_id ?? null,
    proPlan: dbConsultant.pro_plan ?? undefined,
    proStartedAt: dbConsultant.pro_started_at ?? undefined,
    proExpiresAt: dbConsultant.pro_expires_at ?? undefined,
    claimed: dbConsultant.claimed ?? false,
    logo: dbConsultant.logo,
    banner: dbConsultant.banner,
    verified: dbConsultant.verified,
    rating: dbConsultant.rating,
    reviews: dbConsultant.reviews,
    city: dbConsultant.city,
    country: dbConsultant.country,
    homeCountry: dbConsultant.home_country,
    destinationCountries: dbConsultant.destination_countries ?? [],
    services: dbConsultant.services ?? [],
    partnerUniversities: dbConsultant.partner_universities ?? [],
    phone: dbConsultant.phone,
    email: dbConsultant.email,
    website: dbConsultant.website,
    address: dbConsultant.address,
    contactPerson: dbConsultant.contact_person,
    maps: dbConsultant.maps,
    facebook: dbConsultant.facebook,
    instagram: dbConsultant.instagram,
    linkedin: dbConsultant.linkedin,
    youtube: dbConsultant.youtube,
    established: dbConsultant.established,
    description: dbConsultant.description,
    gallery: dbConsultant.gallery ?? [],
  };
}

/*
 * Server-side: the publicly visible profile for a slug
 * (database first, then the original static profile unless
 * it has been claimed). Mirrors ConsultantProfileClient.
 */
export async function getPublicConsultant(
  slug: string,
  approvedClaimedConsultantIds: readonly string[]
): Promise<Consultant | null> {
  const dbConsultant = await getConsultantBySlug(slug);

  if (dbConsultant) {
    return mapDbConsultant(dbConsultant);
  }

  const manualConsultant = consultants.find((c) => c.slug === slug);

  if (!manualConsultant) {
    return null;
  }

  if (approvedClaimedConsultantIds.includes(manualConsultant.id)) {
    return null;
  }

  return manualConsultant;
}
