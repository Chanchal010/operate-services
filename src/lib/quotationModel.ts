import mongoose, { Schema, type Document, type Model } from "mongoose";
import type {
  QuotationBreakdownRow,
  QuotationMetaField,
  QuotationRateRow,
  QuotationRecord,
  QuotationStatus,
  QuotationType,
} from "./acs-types";

export interface QuotationDoc extends Document {
  quotationType: QuotationType;
  quotationNo: string;
  quotationDate: string;
  dateLabel: string;
  titleLine1: string;
  titleLine2: string;
  servicesHeadline: string;
  toName: string;
  siteId?: string | null;
  siteName: string;
  address: string;
  contactPerson?: string;
  mobile: string;
  email: string;
  workType: string;
  dutyBasis: string;
  baseDuty?: string;
  metaFields?: QuotationMetaField[];
  salutation: string;
  introText: string;
  rateItems: QuotationRateRow[];
  roleColumns?: string[];
  breakdownRows?: QuotationBreakdownRow[];
  gstNote: string;
  quotedDailyRateNote?: string;
  monthlyBillingHeading?: string;
  monthlyBillingNote?: string;
  includedNote: string;
  terms: string[];
  closingText: string;
  signatoryOrg: string;
  signatoryLine: string;
  status: QuotationStatus;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const QuotationRateRowSchema = new Schema(
  {
    serviceName: { type: String, default: "" },
    dutyLine1: { type: String, default: "" },
    dutyLine2: { type: String, default: "" },
    monthlyRateText: { type: String, default: "" },
    rateAmount: { type: Number },
    rateUnit: { type: String },
  },
  { _id: false },
);

const QuotationBreakdownRowSchema = new Schema(
  {
    particulars: { type: String, default: "" },
    rateOrSlab: { type: String, default: "" },
    amountText: { type: String, default: "" },
    values: [{ type: String }],
    rowStyle: {
      type: String,
      enum: ["NORMAL", "SUBTOTAL", "HIGHLIGHT", "GRAND_TOTAL"],
      default: "NORMAL",
    },
  },
  { _id: false },
);

const QuotationMetaFieldSchema = new Schema(
  {
    id: { type: String, required: true },
    label: { type: String, default: "" },
    value: { type: String, default: "" },
    enabled: { type: Boolean, default: true },
    fullWidth: { type: Boolean, default: false },
  },
  { _id: false },
);

const AdminQuotationSchema = new Schema<QuotationDoc>(
  {
    quotationType: {
      type: String,
      enum: ["MONTHLY", "PER_DAY", "SECURITY_GUARD", "PER_PARTY"],
      default: "MONTHLY",
      index: true,
    },
    quotationNo: { type: String, required: true, index: true },
    quotationDate: { type: String, default: "" },
    dateLabel: { type: String, default: "" },
    titleLine1: { type: String, default: "MANPOWER SUPPLY QUOTATION" },
    titleLine2: { type: String, default: "QUOTATION" },
    servicesHeadline: { type: String, default: "" },
    toName: { type: String, default: "" },
    siteId: { type: String, default: null },
    siteName: { type: String, default: "" },
    address: { type: String, default: "" },
    contactPerson: { type: String, default: "" },
    mobile: { type: String, default: "" },
    email: { type: String, default: "" },
    workType: { type: String, default: "" },
    dutyBasis: { type: String, default: "" },
    baseDuty: { type: String, default: "" },
    metaFields: { type: [QuotationMetaFieldSchema], default: [] },
    salutation: { type: String, default: "" },
    introText: { type: String, default: "" },
    rateItems: { type: [QuotationRateRowSchema], default: [] },
    roleColumns: { type: [String], default: [] },
    breakdownRows: { type: [QuotationBreakdownRowSchema], default: [] },
    gstNote: { type: String, default: "Extra as applicable, as per Government rules." },
    quotedDailyRateNote: { type: String, default: "" },
    monthlyBillingHeading: { type: String, default: "MONTHLY BILLING (26 DAYS):" },
    monthlyBillingNote: { type: String, default: "" },
    includedNote: { type: String, default: "" },
    terms: { type: [String], default: [] },
    closingText: { type: String, default: "We look forward to your confirmation." },
    signatoryOrg: { type: String, default: "For ADVANCE CORPORATE SECURITY" },
    signatoryLine: { type: String, default: "Jai Gopal Roy | Proprietor / Authorized Signatory" },
    status: {
      type: String,
      enum: ["DRAFT", "SENT", "ACCEPTED", "REJECTED"],
      default: "DRAFT",
      index: true,
    },
    notes: { type: String, default: "" },
  },
  {
    timestamps: true,
    collection: "admin_quotations",
  },
);

export function getAdminQuotationModel(): Model<QuotationDoc> {
  return (
    (mongoose.models.AdminQuotation as Model<QuotationDoc> | undefined) ||
    mongoose.model<QuotationDoc>("AdminQuotation", AdminQuotationSchema)
  );
}

export function serializeQuotation(doc: QuotationDoc | Record<string, unknown>): QuotationRecord {
  const plain =
    typeof (doc as { toObject?: () => Record<string, unknown> }).toObject === "function"
      ? (doc as { toObject: () => Record<string, unknown> }).toObject()
      : (doc as Record<string, unknown>);

  const rawId = plain._id ?? plain.id;
  return {
    id: rawId ? String(rawId) : "",
    quotationType: (plain.quotationType as QuotationType) || "MONTHLY",
    quotationNo: String(plain.quotationNo || ""),
    quotationDate: String(plain.quotationDate || ""),
    dateLabel: String(plain.dateLabel || ""),
    titleLine1: String(plain.titleLine1 || "MANPOWER SUPPLY QUOTATION"),
    titleLine2: String(plain.titleLine2 || "QUOTATION"),
    servicesHeadline: String(plain.servicesHeadline || ""),
    toName: String(plain.toName || ""),
    siteId: plain.siteId ? String(plain.siteId) : null,
    siteName: String(plain.siteName || ""),
    address: String(plain.address || ""),
    contactPerson: String(plain.contactPerson || ""),
    mobile: String(plain.mobile || ""),
    email: String(plain.email || ""),
    workType: String(plain.workType || ""),
    dutyBasis: String(plain.dutyBasis || ""),
    baseDuty: String(plain.baseDuty || ""),
    metaFields: Array.isArray(plain.metaFields) ? (plain.metaFields as QuotationMetaField[]) : [],
    salutation: String(plain.salutation || ""),
    introText: String(plain.introText || ""),
    rateItems: Array.isArray(plain.rateItems) ? (plain.rateItems as QuotationRateRow[]) : [],
    roleColumns: Array.isArray(plain.roleColumns) ? (plain.roleColumns as string[]) : [],
    breakdownRows: Array.isArray(plain.breakdownRows)
      ? (plain.breakdownRows as QuotationBreakdownRow[])
      : [],
    gstNote: String(plain.gstNote || ""),
    quotedDailyRateNote: String(plain.quotedDailyRateNote || ""),
    monthlyBillingHeading: String(plain.monthlyBillingHeading || ""),
    monthlyBillingNote: String(plain.monthlyBillingNote || ""),
    includedNote: String(plain.includedNote || ""),
    terms: Array.isArray(plain.terms) ? (plain.terms as string[]) : [],
    closingText: String(plain.closingText || ""),
    signatoryOrg: String(plain.signatoryOrg || ""),
    signatoryLine: String(plain.signatoryLine || ""),
    status: (plain.status as QuotationStatus) || "DRAFT",
    notes: String(plain.notes || ""),
    createdAt: plain.createdAt ? new Date(String(plain.createdAt)).toISOString() : undefined,
    updatedAt: plain.updatedAt ? new Date(String(plain.updatedAt)).toISOString() : undefined,
  };
}
