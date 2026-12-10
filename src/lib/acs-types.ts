export type QuotationType = "MONTHLY" | "PER_DAY" | "SECURITY_GUARD" | "PER_PARTY";
export type QuotationStatus = "DRAFT" | "SENT" | "ACCEPTED" | "REJECTED";
export type QuotationBreakdownRowStyle = "NORMAL" | "SUBTOTAL" | "HIGHLIGHT" | "GRAND_TOTAL";

export interface QuotationRateRow {
  serviceName: string;
  dutyLine1: string;
  dutyLine2: string;
  monthlyRateText: string;
  rateAmount?: number;
  rateUnit?: string;
}

export interface QuotationBreakdownRow {
  particulars: string;
  rateOrSlab?: string;
  amountText?: string;
  values?: string[];
  rowStyle?: QuotationBreakdownRowStyle;
}

export interface QuotationMetaField {
  id: string;
  label: string;
  value: string;
  enabled: boolean;
  fullWidth?: boolean;
}

export interface QuotationRecord {
  id: string;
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
  createdAt?: string;
  updatedAt?: string;
}

export interface SiteRecord {
  id: string;
  siteName: string;
  clientName?: string;
  billToAddress?: string;
  shipToAddress?: string;
}
