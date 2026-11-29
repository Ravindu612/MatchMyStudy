import {
  listConsultantClaims,
  requireClaimsAdmin,
} from "@/lib/consultantClaimsAdmin";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET(request: Request) {
  const gate = await requireClaimsAdmin(request);

  if (!gate.ok) {
    return NextResponse.json({ error: gate.message }, { status: gate.status });
  }

  try {
    const claims = await listConsultantClaims(gate.admin);
    return NextResponse.json({ claims });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Could not load claim requests." },
      { status: 500 }
    );
  }
}
