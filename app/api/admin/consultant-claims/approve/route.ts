import {
  approveConsultantClaim,
  parseClaimId,
  parseConsultantId,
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
      { error: "Could not approve the claim." },
      { status: 400 }
    );
  }

  const record =
    body && typeof body === "object" ? (body as Record<string, unknown>) : null;
  const claimId = parseClaimId(record?.claimId);
  const consultantId = parseConsultantId(record?.consultantId);

  if (!claimId || !consultantId) {
    return NextResponse.json(
      { error: "Could not approve the claim." },
      { status: 400 }
    );
  }

  try {
    await approveConsultantClaim(gate.admin, claimId, consultantId);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error(error);

    if (
      error instanceof Error &&
      error.message === "This claim does not have a claimant ID."
    ) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json(
      { error: "Could not approve the claim." },
      { status: 500 }
    );
  }
}
