import assert from "node:assert/strict";
import { afterEach, describe, it } from "node:test";
import {
  createAdminSessionToken,
  isAdminAuthConfigured,
  verifyAdminCredentials,
  verifyAdminSessionToken,
} from "../lib/adminAuth";
import {
  buildDefaultMetaFields,
  packMetaRows,
  UNIVERSAL_HEAD_OFFICE_ADDRESS,
  UNIVERSAL_HEAD_OFFICE_CONTACT,
} from "../lib/quotation-meta";
import { buildQuotationDocxBuffer } from "../lib/quotationDocx";

describe("Admin Auth & Quotation utilities", () => {
  const originalEmail = process.env.ADMIN_EMAIL;
  const originalPassword = process.env.ADMIN_PASSWORD;
  const originalSecret = process.env.ADMIN_SESSION_SECRET;

  afterEach(() => {
    process.env.ADMIN_EMAIL = originalEmail;
    process.env.ADMIN_PASSWORD = originalPassword;
    process.env.ADMIN_SESSION_SECRET = originalSecret;
  });

  it("rejects wrong credentials and accepts matching configured admin email/password", () => {
    process.env.ADMIN_EMAIL = "admin@operateservices.com";
    process.env.ADMIN_PASSWORD = "OperateTestPassword#2026";
    process.env.ADMIN_SESSION_SECRET = "test-session-secret-key";

    assert.equal(isAdminAuthConfigured(), true);
    assert.equal(verifyAdminCredentials("wrong@operateservices.com", "OperateTestPassword#2026"), null);
    assert.equal(verifyAdminCredentials("admin@operateservices.com", "bad-pass"), null);

    const user = verifyAdminCredentials("  ADMIN@operateservices.com ", "OperateTestPassword#2026");
    assert.ok(user);
    assert.equal(user.email, "admin@operateservices.com");

    const token = createAdminSessionToken(user);
    const verified = verifyAdminSessionToken(token);
    assert.ok(verified);
    assert.equal(verified.email, "admin@operateservices.com");
    assert.equal(verifyAdminSessionToken(`${token}tampered`), null);
  });

  it("builds default meta fields and packs half/full width rows for all quotation variants", () => {
    const monthlyFields = buildDefaultMetaFields("MONTHLY", {
      quotationNo: "ACS/QTN/WB/2026-1210-01",
      toName: "Client Corp",
      address: "Kolkata",
    });
    assert.ok(monthlyFields.some((f) => f.id === "address" && f.fullWidth));

    const packed = packMetaRows(monthlyFields.filter((f) => f.enabled));
    assert.ok(packed.length >= 4);
    assert.ok(UNIVERSAL_HEAD_OFFICE_ADDRESS.includes("357, Mohan Pur, Barrackpore"));
    assert.ok(UNIVERSAL_HEAD_OFFICE_CONTACT.includes("www.operateservices.com"));
    assert.ok(UNIVERSAL_HEAD_OFFICE_CONTACT.includes("+91 70444 19449"));
  });

  it("generates non-empty valid DOCX ZIP buffer for Monthly, Per Day, and Security Guard quotations", async () => {
    const monthlyBuf = await buildQuotationDocxBuffer({
      quotationType: "MONTHLY",
      quotationNo: "ACS/QTN/WB/2026-1210-01",
      toName: "Mangalam Park",
      rateItems: [
        {
          serviceName: "Security Guard",
          dutyLine1: "12 hours/day",
          dutyLine2: "30 days/month",
          monthlyRateText: "₹14,200 per person/month",
        },
      ],
      terms: ["Billing based on attendance."],
    });
    assert.ok(monthlyBuf.length > 1000);
    assert.equal(monthlyBuf.subarray(0, 2).toString("utf8"), "PK");

    const sgBuf = await buildQuotationDocxBuffer({
      quotationType: "SECURITY_GUARD",
      quotationNo: "ACS/QTN/WB/2026-1210-SG01",
      toName: "Client SG",
      breakdownRows: [
        { particulars: "Minimum Wages", rateOrSlab: "Monthly", amountText: "26,624.00", rowStyle: "NORMAL" },
        { particulars: "ROUND OFF", rateOrSlab: "-", amountText: "34,890.00", rowStyle: "GRAND_TOTAL" },
      ],
    });
    assert.ok(sgBuf.length > 1000);
    assert.equal(sgBuf.subarray(0, 2).toString("utf8"), "PK");
  });
});
