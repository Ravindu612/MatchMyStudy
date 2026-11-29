import {
  parseClaimId,
  rejectConsultantClaim,
  requireClaimsAdmin,
} from "@/lib/consultantClaimsAdmin";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function POST(request: Request) {
  const gate = await requireClaimsAdmin(request);

  if (!gate.ok) {
    return NextResponse.json({ error: gate.message }, { status: gate.status });
  }

  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Could not reject the claim." },
      { status: 400 }
    );
  }

  const record =
    body && typeof body === "object" ? (body as Record<string, unknown>) : null;
  const claimId = parseClaimId(record?.claimId);

  if (!claimId) {
    return NextResponse.json(
      { error: "Could not reject the claim." },
      { status: 400 }
    );
  }

  try {
    await rejectConsultantClaim(gate.admin, claimId);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Could not reject the claim." },
      { status: 500 }
    );
  }
}
