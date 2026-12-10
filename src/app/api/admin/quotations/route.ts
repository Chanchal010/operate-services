import { NextResponse } from "next/server";
import { getAuthenticatedAdminFromRequest } from "@/lib/adminAuth";
import { connectOperateServicesDB } from "@/lib/mongodb";
import { getAdminQuotationModel, serializeQuotation } from "@/lib/quotationModel";

export async function GET(request: Request) {
  const admin = await getAuthenticatedAdminFromRequest(request);
  if (!admin) {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }

  const db = await connectOperateServicesDB();
  if (!db) {
    return NextResponse.json(
      { success: false, message: "Database connection unavailable." },
      { status: 503 },
    );
  }

  try {
    const { searchParams } = new URL(request.url);
    const quotationType = searchParams.get("quotationType");
    const limitParam = Number(searchParams.get("limit") || 100);
    const limit = Number.isFinite(limitParam) && limitParam > 0 ? Math.min(limitParam, 500) : 100;

    const filter: Record<string, unknown> = {};
    if (quotationType === "MONTHLY") {
      filter.quotationType = { $in: ["MONTHLY", "PER_PARTY"] };
    } else if (quotationType) {
      filter.quotationType = quotationType;
    }

    const AdminQuotation = getAdminQuotationModel();
    const docs = await AdminQuotation.find(filter)
      .sort({ createdAt: -1 })
      .limit(limit)
      .exec();

    return NextResponse.json({
      success: true,
      data: docs.map((d) => serializeQuotation(d)),
    });
  } catch (error) {
    console.error("[GET /api/admin/quotations] Error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to fetch quotations." },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  const admin = await getAuthenticatedAdminFromRequest(request);
  if (!admin) {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }

  const db = await connectOperateServicesDB();
  if (!db) {
    return NextResponse.json(
      { success: false, message: "Database connection unavailable." },
      { status: 503 },
    );
  }

  try {
    const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
    if (!body) {
      return NextResponse.json(
        { success: false, message: "Invalid JSON payload." },
        { status: 400 },
      );
    }

    const AdminQuotation = getAdminQuotationModel();
    const quotationNo =
      typeof body.quotationNo === "string" && body.quotationNo.trim()
        ? body.quotationNo.trim()
        : `ACS/QTN/WB/${new Date().toISOString().slice(0, 10).replace(/-/g, "")}-01`;

    const created = await AdminQuotation.create({
      ...body,
      quotationNo,
    });

    return NextResponse.json(
      {
        success: true,
        data: serializeQuotation(created),
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("[POST /api/admin/quotations] Error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to save quotation." },
      { status: 500 },
    );
  }
}
