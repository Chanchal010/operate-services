import { NextResponse, type NextRequest } from 'next/server';

const ALLOWED_TABS = new Set([
  'Quote_Requests',
  'Contact_Inquiries',
  'Compliance_Audits',
  'ITI_Trade_Leads',
  'Worker_Onboarding',
  'Job_Applications',
  'WhatsApp_Leads',
  'Email_Leads',
  'Call_Clicks',
]);

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const sheetTab = typeof body?.sheetTab === 'string' && ALLOWED_TABS.has(body.sheetTab)
      ? body.sheetTab
      : 'Contact_Inquiries';

    const istTimestamp = new Date().toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
      dateStyle: 'medium',
      timeStyle: 'medium',
    });

    const record = {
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

    let forwarded = false;
    if (webhookUrl) {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 7000);
      try {
        const res = await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(record),
          redirect: 'follow',
          signal: controller.signal,
        });
        forwarded = res.ok;
      } catch {
        forwarded = false;
      } finally {
        clearTimeout(timeout);
      }
    }

    return NextResponse.json({
      ok: true,
      referenceId: record.referenceId,
      sheetTab,
      forwarded,
    });
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid lead payload' }, { status: 400 });
  }
}
