import { NextResponse } from "next/server";

import { snapshotToWorkbookBuffer } from "@/lib/excel-backup";
import type { TrackerSnapshot } from "@/types/tracker";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const snapshot = (await request.json()) as TrackerSnapshot;
    const workbookBuffer = await snapshotToWorkbookBuffer(snapshot);

    return new NextResponse(workbookBuffer, {
      status: 200,
      headers: {
        "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        "Content-Disposition": 'attachment; filename="questify-backup.xlsx"'
      }
    });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to export workbook." },
      { status: 500 }
    );
  }
}
