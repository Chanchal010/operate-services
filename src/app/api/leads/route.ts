import { NextResponse, type NextRequest } from 'next/server';
import type { SheetTabName } from '@/lib/leadCapture';
import { connectOperateServicesDB, OPERATE_SERVICES_DB_NAME } from '@/lib/mongodb';
import { getLeadModelForTab } from '@/lib/leadModels';

const ALLOWED_TABS = new Set<SheetTabName>([
  'Quote_Requests',
  'Contact_Inquiries',
  'Compliance_Audits',
  'ITI_Trade_Leads',
  'Worker_Onboarding',
  'Job_Applications',
  'WhatsApp_Leads',
  'WhatsApp_Group_Joins',
  'Email_Leads',
  'Call_Clicks',
]);

async function forwardToGoogleSheet(webhookUrl: string, record: Record<string, unknown>): Promise<boolean> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(record),
      redirect: 'follow',
      signal: controller.signal,
    });
    return res.ok;
  } catch {
    return false;
  } finally {
    clearTimeout(timeout);
  }
}

async function saveToOperateServicesMongo(sheetTab: SheetTabName, record: Record<string, unknown>): Promise<{
  savedToDb: boolean;
  collectionName: string;
}> {
  const model = getLeadModelForTab(sheetTab);
  const collectionName = model.collection.name;
  try {
    const conn = await connectOperateServicesDB();
    if (!conn) return { savedToDb: false, collectionName };
    await model.create(record);
    return { savedToDb: true, collectionName };
  } catch (err) {
    console.error(`[OperateServices DB] Write failed for ${collectionName}:`, (err as Error)?.message || err);
    return { savedToDb: false, collectionName };
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const rawTab = typeof body?.sheetTab === 'string' ? (body.sheetTab as SheetTabName) : 'Contact_Inquiries';
    const sheetTab: SheetTabName = ALLOWED_TABS.has(rawTab) ? rawTab : 'Contact_Inquiries';

    const istTimestamp = new Date().toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
      dateStyle: 'medium',
      timeStyle: 'medium',
    });

    const record: Record<string, unknown> = {
      referenceId: body?.referenceId || `OS-${Date.now().toString().slice(-6)}`,
      timestampIST: istTimestamp,
      timestampISO: new Date().toISOString(),
      brand: 'OperateServices',
      sheetTab,
      userType: String(body?.userType || 'General'),
      workCategory: String(body?.workCategory || 'General'),
      sourcePath: String(body?.sourcePath || '/'),
      ...(typeof body?.payload === 'object' && body.payload !== null ? body.payload : {}),
    };

    const webhookUrl =
      process.env.GOOGLE_SHEET_WEBHOOK_URL ||
      process.env.NEXT_PUBLIC_LEAD_SHEET_WEBHOOK_URL;

    const [forwarded, dbResult] = await Promise.all([
      webhookUrl ? forwardToGoogleSheet(webhookUrl, record) : Promise.resolve(false),
      saveToOperateServicesMongo(sheetTab, record),
    ]);

    return NextResponse.json({
      ok: true,
      referenceId: record.referenceId,
      sheetTab,
      dbName: OPERATE_SERVICES_DB_NAME,
      collection: dbResult.collectionName,
      savedToDb: dbResult.savedToDb,
      forwarded,
    });
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid lead payload' }, { status: 400 });
  }
}
