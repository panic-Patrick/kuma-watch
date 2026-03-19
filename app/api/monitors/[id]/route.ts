import { NextResponse } from "next/server";
import { getDashboardData } from "@/lib/kuma";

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

    const data = await getDashboardData();
    const allMonitors = data.groups.flatMap((g) => g.monitors);
    const monitor = allMonitors.find((m) => m.id === monitorId);

    if (!monitor) {
      return NextResponse.json({ error: "Monitor not found" }, { status: 404 });
    }

    return NextResponse.json(monitor);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
