import { NextResponse } from "next/server";
import { getHeartbeats } from "@/lib/kuma";

export const dynamic = "force-dynamic";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const monitorId = parseInt(id, 10);
    if (isNaN(monitorId)) {
      return NextResponse.json({ error: "Invalid monitor ID" }, { status: 400 });
    }

    const heartbeatData = await getHeartbeats();
    const heartbeats = heartbeatData.heartbeatList[monitorId] ?? [];
    const uptime24h = heartbeatData.uptimeList[`${monitorId}_24`] ?? 0;
    const uptime720h = heartbeatData.uptimeList[`${monitorId}_720`] ?? 0;

    return NextResponse.json({ heartbeats, uptime24h, uptime720h });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
