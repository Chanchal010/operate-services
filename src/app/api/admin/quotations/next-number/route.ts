import { NextResponse } from "next/server";
import { getAuthenticatedAdminFromRequest } from "@/lib/adminAuth";
import { connectOperateServicesDB } from "@/lib/mongodb";
import { getAdminQuotationModel } from "@/lib/quotationModel";

export async function GET(request: Request) {
  const admin = await getAuthenticatedAdminFromRequest(request);
  if (!admin) {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const rawDate = searchParams.get("quotationDate") || "";
  const isoDate = /^\d{4}-\d{2}-\d{2}$/.test(rawDate)
    ? rawDate
    : new Date().toISOString().slice(0, 10);

  const prefix = `ACS/QTN/WB/${isoDate.slice(0, 4)}-${isoDate.slice(5, 7)}${isoDate.slice(8, 10)}-`;
  let seq = 1;

  const db = await connectOperateServicesDB();
  if (db) {
    try {
      const AdminQuotation = getAdminQuotationModel();
      const existingCount = await AdminQuotation.countDocuments({
        quotationNo: { $regex: `^${prefix.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}` },
      }).exec();
      seq = existingCount + 1;
    } catch {
      seq = 1;
    }
  }

  const quotationNo = `${prefix}${String(seq).padStart(2, "0")}`;
  return NextResponse.json({
    success: true,
    data: { quotationNo },
  });
}
