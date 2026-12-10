import * as React from "react";

const KNOWN_BUTTON_DESCRIPTIONS: Record<string, string> = {
  "reset filters": "Clear all active search queries, site, status, and date filters",
  "new monthly quotation": "Create a new Monthly Supply Quotation using the official ACS Word template",
  "new per day basis quotation": "Create a new multi-role Per Day Basis Quotation with statutory breakdown",
  "new security guard quotation": "Create a new Only For Security Guard Quotation with Bonus & Round Off breakdown",
  "add role": "Add another manpower category column (e.g., Guard, Supervisor, Housekeeping) to this quotation",
  "add field": "Add a custom field to the top client & metadata grid on this quotation",
  "reset fields": "Restore the standard default top client & metadata fields for this quotation format",
  "recalculate breakdown & round off": "Auto-compute ESI, EPF, Bonus, Sub Total, Admin Charge, and Round Off from wage and slabs",
  "recalculate per-day table & notes": "Auto-compute ESI, EPF, Admin, Reliever, 12-Hr Per Day & 26-Day Monthly totals across all role columns",
  "save quotation": "Save this quotation in the OperateServices MongoDB database so it can be edited, duplicated, or exported anytime",
  "download word": "Generate and download an editable Microsoft Word (.docx) replica preserving ACS formatting",
  "export pdf": "Open print-ready A4 replica view to save or print as PDF",
  cancel: "Close without saving changes",
  close: "Close this panel",
  done: "Finish and close this panel",
  save: "Save and apply your changes",
};

function extractTextFromNode(node: React.ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(extractTextFromNode).join(" ");
  if (React.isValidElement<{ children?: React.ReactNode }>(node)) {
    return extractTextFromNode(node.props?.children);
  }
  return "";
}

export function resolveButtonTooltip(options: {
  tooltip?: string | undefined;
  title?: string | undefined;
  ariaLabel?: string | undefined;
  children?: React.ReactNode;
}): string | undefined {
  const explicit = (options.tooltip || options.title || "").trim();
  if (explicit) return explicit;

  const aria = (options.ariaLabel || "").trim();
  if (aria) {
    const lowerAria = aria.toLowerCase();
    if (lowerAria.startsWith("view ")) return `${aria} — inspect full quotation replica`;
    if (lowerAria.startsWith("edit ")) return `${aria} — modify details`;
    if (lowerAria.startsWith("delete ") || lowerAria.startsWith("remove ")) {
      return `${aria} — remove permanently`;
    }
    return aria;
  }

  const label = extractTextFromNode(options.children).replace(/\s+/g, " ").trim();
  if (!label) return undefined;

  const normalized = label.toLowerCase().replace(/[→←•]+/g, "").trim();
  if (KNOWN_BUTTON_DESCRIPTIONS[normalized]) {
    return KNOWN_BUTTON_DESCRIPTIONS[normalized];
  }

  if (/^(add|create|new)\b/i.test(label)) return `${label} — create a new record`;
  if (/^(view|inspect|preview)\b/i.test(label)) return `${label} — inspect full details`;
  if (/^(edit|update)\b/i.test(label)) return `${label} — modify details`;
  if (/^(delete|remove)\b/i.test(label)) return `${label} — remove this record`;
  if (/^(export|download)\b/i.test(label)) return `${label} — download file`;
  if (/^(print)\b/i.test(label)) return `${label} — open print preview`;

  return label;
}
