import { NextResponse } from "next/server";
import { getDashboardData } from "@/lib/kuma";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const data = await getDashboardData();
    return NextResponse.json({
      totalUp: data.totalUp,
      totalDown: data.totalDown,
      totalPending: data.totalPending,
      totalMaintenance: data.totalMaintenance,
      totalMonitors: data.totalMonitors,
      incident: data.incidents[0] ?? null,
      config: data.config,
      lastUpdated: data.lastUpdated,
      allOperational: data.totalDown === 0 && data.totalPending === 0,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
