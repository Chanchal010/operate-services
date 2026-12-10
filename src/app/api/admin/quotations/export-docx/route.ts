import { NextResponse } from "next/server";
import { getAuthenticatedAdminFromRequest } from "@/lib/adminAuth";
import { buildQuotationDocxBuffer } from "@/lib/quotationDocx";
import type { QuotationRecord } from "@/lib/acs-types";

export async function POST(request: Request) {
  const admin = await getAuthenticatedAdminFromRequest(request);
  if (!admin) {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json().catch(() => null)) as Partial<QuotationRecord> | null;
    if (!body) {
      return NextResponse.json(
        { success: false, message: "Invalid quotation payload." },
        { status: 400 },
      );
    }

    const buffer = await buildQuotationDocxBuffer(body);
    const safeName = (body.quotationNo || "OperateServices-Quotation").replace(/[^A-Z0-9._-]+/gi, "-");

    return new NextResponse(new Uint8Array(buffer), {
      status: 200,
      headers: {
        "Content-Type":
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        "Content-Disposition": `attachment; filename="${safeName}.docx"`,
      },
    });
  } catch (error) {
    console.error("[POST /api/admin/quotations/export-docx] Error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to generate Word (.docx) document." },
      { status: 500 },
    );
  }
}
