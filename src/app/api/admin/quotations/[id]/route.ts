import mongoose from "mongoose";
import { NextResponse } from "next/server";
import { getAuthenticatedAdminFromRequest } from "@/lib/adminAuth";
import { connectOperateServicesDB } from "@/lib/mongodb";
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

  return NextResponse.json({ success: true, data: serializeQuotation(doc) });
}

export async function PATCH(request: Request, context: RouteContext) {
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

  try {
    const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
    if (!body) {
      return NextResponse.json({ success: false, message: "Invalid JSON payload." }, { status: 400 });
    }
    const { id: _idIgnored, _id: _mongoIdIgnored, ...updateFields } = body;
    void _idIgnored;
    void _mongoIdIgnored;

    const AdminQuotation = getAdminQuotationModel();
    const updated = await AdminQuotation.findByIdAndUpdate(
      id,
      { $set: updateFields },
      { new: true, runValidators: true },
    ).exec();

    if (!updated) {
      return NextResponse.json({ success: false, message: "Quotation not found." }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: serializeQuotation(updated) });
  } catch (error) {
    console.error("[PATCH /api/admin/quotations/[id]] Error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to update quotation." },
      { status: 500 },
    );
  }
}

export async function DELETE(request: Request, context: RouteContext) {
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
  const deleted = await AdminQuotation.findByIdAndDelete(id).exec();
  if (!deleted) {
    return NextResponse.json({ success: false, message: "Quotation not found." }, { status: 404 });
  }

  return NextResponse.json({ success: true, data: { deletedId: id } });
}
