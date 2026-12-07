import mongoose, { Schema, type Model, type Document } from 'mongoose';
import type { SheetTabName } from './leadCapture';

export interface LeadDocument extends Document {
  referenceId: string;
  timestampIST: string;
  timestampISO: string;
  brand: string;
  sheetTab: SheetTabName;
  userType: string;
  workCategory: string;
  sourcePath: string;
  name?: string;
  fullName?: string;
  phone?: string;
  email?: string;
  city?: string;
  [key: string]: unknown;
}

function createLeadSchema(collectionName: string) {
  return new Schema<LeadDocument>(
    {
      referenceId: { type: String, required: true, index: true },
      timestampIST: { type: String, required: true },
      timestampISO: { type: String, required: true },
      brand: { type: String, default: 'OperateServices' },
      sheetTab: { type: String, required: true },
      userType: { type: String, default: 'General', index: true },
      workCategory: { type: String, default: 'General', index: true },
      sourcePath: { type: String, default: '/' },
      name: { type: String },
      fullName: { type: String },
      phone: { type: String, index: true },
      contactPhone: { type: String },
      email: { type: String, index: true },
      businessEmail: { type: String },
      workEmail: { type: String },
      city: { type: String },
      cityName: { type: String },
    },
    {
      collection: collectionName,
      strict: false,
      timestamps: true,
    }
  );
}

const TAB_TO_MODEL_CONFIG: Record<SheetTabName, { modelName: string; collectionName: string }> = {
  Quote_Requests: { modelName: 'QuoteRequest', collectionName: 'quote_requests' },
  Contact_Inquiries: { modelName: 'ContactInquiry', collectionName: 'contact_inquiries' },
  Compliance_Audits: { modelName: 'ComplianceAudit', collectionName: 'compliance_audits' },
  ITI_Trade_Leads: { modelName: 'ITITradeLead', collectionName: 'iti_trade_leads' },
  Worker_Onboarding: { modelName: 'WorkerOnboarding', collectionName: 'worker_onboardings' },
  Job_Applications: { modelName: 'JobApplication', collectionName: 'job_applications' },
  WhatsApp_Leads: { modelName: 'WhatsAppLead', collectionName: 'whatsapp_leads' },
  WhatsApp_Group_Joins: { modelName: 'WhatsAppGroupJoin', collectionName: 'whatsapp_group_joins' },
  Email_Leads: { modelName: 'EmailLead', collectionName: 'email_leads' },
  Call_Clicks: { modelName: 'CallClick', collectionName: 'call_clicks' },
};

export function getLeadModelForTab(sheetTab: SheetTabName): Model<LeadDocument> {
  const cfg = TAB_TO_MODEL_CONFIG[sheetTab] || TAB_TO_MODEL_CONFIG.Contact_Inquiries;
  if (mongoose.models[cfg.modelName]) {
    return mongoose.models[cfg.modelName] as Model<LeadDocument>;
  }
  return mongoose.model<LeadDocument>(cfg.modelName, createLeadSchema(cfg.collectionName));
}
