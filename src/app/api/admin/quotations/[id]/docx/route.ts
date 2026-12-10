import mongoose from "mongoose";
import { NextResponse } from "next/server";
import { getAuthenticatedAdminFromRequest } from "@/lib/adminAuth";
import { connectOperateServicesDB } from "@/lib/mongodb";
import { buildQuotationDocxBuffer } from "@/lib/quotationDocx";
import { getAdminQuotationModel, serializeQuotation } from "@/lib/quotationModel";

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(request: Request, context: RouteContext) {
  const admin = await getAuthenticatedAdminFromRequest(request);
  if (!admin) {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return NextResponse.json({ success: false, message: "Invalid quotation ID." }, { status: 400 });
  }

  const db = await connectOperateServicesDB();
  if (!db) {
    return NextResponse.json({ success: false, message: "Database unavailable." }, { status: 503 });
  }

  const AdminQuotation = getAdminQuotationModel();
  const doc = await AdminQuotation.findById(id).exec();
  if (!doc) {
    return NextResponse.json({ success: false, message: "Quotation not found." }, { status: 404 });
  }

  try {
    const serialized = serializeQuotation(doc);
    const buffer = await buildQuotationDocxBuffer(serialized);
    const safeName = (serialized.quotationNo || "OperateServices-Quotation").replace(/[^A-Z0-9._-]+/gi, "-");

    return new NextResponse(new Uint8Array(buffer), {
      status: 200,
      headers: {
        "Content-Type":
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        "Content-Disposition": `attachment; filename="${safeName}.docx"`,
      },
    });
  } catch (error) {
    console.error("[GET /api/admin/quotations/[id]/docx] Error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to generate Word (.docx) document." },
      { status: 500 },
    );
  }
}
