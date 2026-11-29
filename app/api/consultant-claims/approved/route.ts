import { listApprovedClaimedConsultantIds } from "@/lib/approvedConsultantClaims";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET() {
  const consultantIds = await listApprovedClaimedConsultantIds();

  return NextResponse.json(
    { consultantIds },
    {
      headers: {
        "cache-control": "no-store",
      },
    }
  );
}
