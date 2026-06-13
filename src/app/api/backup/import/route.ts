import { NextResponse } from "next/server";

import { workbookBufferToSnapshot } from "@/lib/excel-backup";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No Excel file was uploaded." }, { status: 400 });
    }

    const fileBuffer = Buffer.from(await file.arrayBuffer());
    const snapshot = await workbookBufferToSnapshot(fileBuffer);

    return NextResponse.json(snapshot);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to import workbook." },
      { status: 500 }
    );
  }
}
