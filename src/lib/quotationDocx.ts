import fs from "fs";
import path from "path";
import {
  AlignmentType,
  BorderStyle,
  Document,
  ImageRun,
  Packer,
  Paragraph,
  ShadingType,
  Table,
  TableCell,
  TableRow,
  TextRun,
  WidthType,
} from "docx";
import type { QuotationBreakdownRowStyle, QuotationRecord } from "./acs-types";
import {
  getEnabledMetaFields,
  packMetaRows,
  UNIVERSAL_HEAD_OFFICE_ADDRESS,
  UNIVERSAL_HEAD_OFFICE_CONTACT,
} from "./quotation-meta";

function loadQuotationLogoBuffer(): Buffer | null {
  const filePath = path.join(process.cwd(), "public", "images", "operateservices_logo.png");
  if (fs.existsSync(filePath)) {
    return fs.readFileSync(filePath);
  }
  return null;
}

const CELL_BORDER = {
  top: { style: BorderStyle.SINGLE, size: 4, color: "C4D3E0" },
  bottom: { style: BorderStyle.SINGLE, size: 4, color: "C4D3E0" },
  left: { style: BorderStyle.SINGLE, size: 4, color: "C4D3E0" },
  right: { style: BorderStyle.SINGLE, size: 4, color: "C4D3E0" },
} as const;

const NO_BORDERS = {
  top: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
  bottom: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
  left: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
  right: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
} as const;

function getBreakdownRowStyle(rowStyle?: QuotationBreakdownRowStyle) {
  switch (rowStyle) {
    case "SUBTOTAL":
      return { fill: "F5F8FB", bold: true, topHighlight: true };
    case "HIGHLIGHT":
      return { fill: "EAF2F8", bold: true, topHighlight: true };
    case "GRAND_TOTAL":
      return { fill: "DDE9F2", bold: true, topHighlight: true };
    default:
      return { fill: "FFFFFF", bold: false, topHighlight: false };
  }
}

export async function buildQuotationDocxBuffer(input: Partial<QuotationRecord>): Promise<Buffer> {
  const qType = input.quotationType || "MONTHLY";
  const isSecurityGuard = qType === "SECURITY_GUARD";
  const isPerDay = qType === "PER_DAY";
  const logoBuffer = loadQuotationLogoBuffer();

  const letterheadTable = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: NO_BORDERS,
    rows: [
      new TableRow({
        children: [
          new TableCell({
            width: { size: 38, type: WidthType.PERCENTAGE },
            borders: NO_BORDERS,
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                spacing: { after: 40 },
                children: [
                  new TextRun({
                    text: "CERTIFIED COMPANY",
                    bold: true,
                    size: 14,
                    color: "00558C",
                  }),
                ],
              }),
              new Paragraph({
                alignment: AlignmentType.CENTER,
                children: logoBuffer
                  ? [
                      new ImageRun({
                        data: logoBuffer,
                        type: "png",
                        transformation: { width: 112, height: 64 },
                      }),
                    ]
                  : [
                      new TextRun({
                        text: "OPERATE SERVICES",
                        bold: true,
                        size: 28,
                        color: "001C36",
                      }),
                    ],
              }),
              new Paragraph({
                alignment: AlignmentType.CENTER,
                spacing: { before: 40 },
                children: [
                  new TextRun({
                    text: "OPERATE ",
                    bold: true,
                    size: 22,
                    color: "001C36",
                  }),
                  new TextRun({
                    text: "SERVICES",
                    bold: true,
                    size: 22,
                    color: "F09200",
                  }),
                ],
              }),
            ],
          }),
          new TableCell({
            width: { size: 62, type: WidthType.PERCENTAGE },
            borders: NO_BORDERS,
            children: [
              new Paragraph({
                alignment: AlignmentType.RIGHT,
                children: [
                  new TextRun({
                    text: "OPERATE SERVICES",
                    bold: true,
                    size: 30,
                    color: "001C36",
                    font: "Times New Roman",
                  }),
                ],
              }),
              new Paragraph({
                alignment: AlignmentType.RIGHT,
                children: [
                  new TextRun({
                    text: "FACILITY MANAGEMENT  |  MANPOWER OUTSOURCING",
                    bold: true,
                    size: 17,
                    color: "00558C",
                    font: "Times New Roman",
                  }),
                ],
              }),
              new Paragraph({
                alignment: AlignmentType.RIGHT,
                children: [
                  new TextRun({
                    text: "Udyam Registered  |  Trademark Licensed",
                    bold: true,
                    size: 17,
                    color: "D98200",
                    font: "Times New Roman",
                  }),
                ],
              }),
              new Paragraph({
                alignment: AlignmentType.RIGHT,
                children: [
                  new TextRun({
                    text: "+91 70444 19449  |  www.operateservices.com",
                    size: 17,
                    color: "001C36",
                    font: "Times New Roman",
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });

  const packedMeta = packMetaRows(getEnabledMetaFields(qType, input));
  const metaTable =
    packedMeta.length > 0
      ? new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          rows: packedMeta.map((row, idx) => {
            const fill = idx % 2 === 0 ? "EAF1F7" : "F4F7FA";
            if (row.kind === "full") {
              return new TableRow({
                children: [
                  new TableCell({
                    columnSpan: 2,
                    borders: CELL_BORDER,
                    shading: { type: ShadingType.CLEAR, fill },
                    margins: { top: 60, bottom: 60, left: 100, right: 100 },
                    children: [
                      new Paragraph({
                        children: [
                          new TextRun({ text: `${row.field.label} `, bold: true, size: 18, color: "1C4475" }),
                          new TextRun({ text: row.field.value || "—", size: 18, color: "293B50" }),
                        ],
                      }),
                    ],
                  }),
                ],
              });
            }
            return new TableRow({
              children: [row.left, row.right].map(
                (cell) =>
                  new TableCell({
                    width: { size: 50, type: WidthType.PERCENTAGE },
                    borders: CELL_BORDER,
                    shading: { type: ShadingType.CLEAR, fill },
                    margins: { top: 60, bottom: 60, left: 100, right: 100 },
                    children: [
                      new Paragraph({
                        children: [
                          new TextRun({ text: `${cell.label} `, bold: true, size: 18, color: "1C4475" }),
                          new TextRun({ text: cell.value || "—", size: 18, color: "293B50" }),
                        ],
                      }),
                    ],
                  }),
              ),
            });
          }),
        })
      : null;

  let mainTable: Table;
  if (isSecurityGuard) {
    const rows = input.breakdownRows || [];
    mainTable = new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: [
        new TableRow({
          children: ["PARTICULARS", "RATE / SLAB", "AMOUNT (INR)"].map((h, idx) =>
            new TableCell({
              width: { size: idx === 0 ? 52 : 24, type: WidthType.PERCENTAGE },
              borders: CELL_BORDER,
              shading: { type: ShadingType.CLEAR, fill: "1F497D" },
              margins: { top: 80, bottom: 80, left: 100, right: 100 },
              children: [
                new Paragraph({
                  alignment: idx === 0 ? AlignmentType.LEFT : AlignmentType.CENTER,
                  children: [new TextRun({ text: h, bold: true, size: 19, color: "FFFFFF" })],
                }),
              ],
            }),
          ),
        }),
        ...rows.map((r) => {
          const st = getBreakdownRowStyle(r.rowStyle);
          const clr = st.bold ? "1F497D" : "263A50";
          return new TableRow({
            children: [
              new TableCell({
                borders: CELL_BORDER,
                shading: { type: ShadingType.CLEAR, fill: st.fill },
                margins: { top: 70, bottom: 70, left: 100, right: 100 },
                children: [
                  new Paragraph({
                    children: [new TextRun({ text: r.particulars || "—", bold: st.bold, size: 18, color: clr })],
                  }),
                ],
              }),
              new TableCell({
                borders: CELL_BORDER,
                shading: { type: ShadingType.CLEAR, fill: st.fill },
                margins: { top: 70, bottom: 70, left: 100, right: 100 },
                children: [
                  new Paragraph({
                    alignment: AlignmentType.CENTER,
                    children: [new TextRun({ text: r.rateOrSlab || "-", bold: st.bold, size: 18, color: clr })],
                  }),
                ],
              }),
              new TableCell({
                borders: CELL_BORDER,
                shading: { type: ShadingType.CLEAR, fill: st.fill },
                margins: { top: 70, bottom: 70, left: 100, right: 100 },
                children: [
                  new Paragraph({
                    alignment: AlignmentType.RIGHT,
                    children: [new TextRun({ text: r.amountText || "0.00", bold: true, size: 18, color: clr })],
                  }),
                ],
              }),
            ],
          });
        }),
      ],
    });
  } else if (isPerDay) {
    const cols =
      input.roleColumns && input.roleColumns.length > 0
        ? input.roleColumns
        : ["HOUSEKEEPING", "HOUSEKEEPING\nSUPERVISOR"];
    const firstColPct = cols.length <= 2 ? 52 : 40;
    const roleColPct = Math.floor((100 - firstColPct) / cols.length);
    const rows = input.breakdownRows || [];
    mainTable = new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: [
        new TableRow({
          children: [
            new TableCell({
              width: { size: firstColPct, type: WidthType.PERCENTAGE },
              borders: CELL_BORDER,
              shading: { type: ShadingType.CLEAR, fill: "1F497D" },
              margins: { top: 80, bottom: 80, left: 100, right: 100 },
              children: [
                new Paragraph({
                  children: [new TextRun({ text: "PARTICULARS", bold: true, size: 19, color: "FFFFFF" })],
                }),
              ],
            }),
            ...cols.map(
              (c) =>
                new TableCell({
                  width: { size: roleColPct, type: WidthType.PERCENTAGE },
                  borders: CELL_BORDER,
                  shading: { type: ShadingType.CLEAR, fill: "1F497D" },
                  margins: { top: 80, bottom: 80, left: 80, right: 80 },
                  children: [
                    new Paragraph({
                      alignment: AlignmentType.CENTER,
                      children: [
                        new TextRun({
                          text: c.replace(/\n/g, " "),
                          bold: true,
                          size: 19,
                          color: "FFFFFF",
                        }),
                      ],
                    }),
                  ],
                }),
            ),
          ],
        }),
        ...rows.map((r) => {
          const st = getBreakdownRowStyle(r.rowStyle);
          const partClr = st.bold ? "1F497D" : "263A50";
          const valClr = st.bold ? "D92E50" : "263A50";
          return new TableRow({
            children: [
              new TableCell({
                borders: CELL_BORDER,
                shading: { type: ShadingType.CLEAR, fill: st.fill },
                margins: { top: 70, bottom: 70, left: 100, right: 100 },
                children: [
                  new Paragraph({
                    children: [new TextRun({ text: r.particulars || "—", bold: st.bold, size: 18, color: partClr })],
                  }),
                ],
              }),
              ...cols.map(
                (_, cIdx) =>
                  new TableCell({
                    borders: CELL_BORDER,
                    shading: { type: ShadingType.CLEAR, fill: st.fill },
                    margins: { top: 70, bottom: 70, left: 80, right: 80 },
                    children: [
                      new Paragraph({
                        alignment: AlignmentType.CENTER,
                        children: [
                          new TextRun({
                            text: r.values?.[cIdx] ?? "-",
                            bold: st.bold,
                            size: 18,
                            color: valClr,
                          }),
                        ],
                      }),
                    ],
                  }),
              ),
            ],
          });
        }),
      ],
    });
  } else {
    const rates = input.rateItems || [];
    mainTable = new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: [
        new TableRow({
          children: [
            { label: "Service / Particulars", pct: 33 },
            { label: "Duty Basis", pct: 30 },
            { label: "Monthly Rate", pct: 37 },
          ].map(
            (h) =>
              new TableCell({
                width: { size: h.pct, type: WidthType.PERCENTAGE },
                borders: CELL_BORDER,
                shading: { type: ShadingType.CLEAR, fill: "1C4475" },
                margins: { top: 80, bottom: 80, left: 100, right: 100 },
                children: [
                  new Paragraph({
                    children: [new TextRun({ text: h.label, bold: true, size: 20, color: "FFFFFF" })],
                  }),
                ],
              }),
          ),
        }),
        ...rates.map(
          (r) =>
            new TableRow({
              children: [
                new TableCell({
                  borders: CELL_BORDER,
                  margins: { top: 80, bottom: 80, left: 100, right: 100 },
                  children: [
                    new Paragraph({
                      children: [new TextRun({ text: r.serviceName || "—", size: 20, color: "293B50" })],
                    }),
                  ],
                }),
                new TableCell({
                  borders: CELL_BORDER,
                  margins: { top: 80, bottom: 80, left: 100, right: 100 },
                  children: [
                    new Paragraph({
                      children: [new TextRun({ text: r.dutyLine1 || "", size: 19, color: "293B50" })],
                    }),
                    ...(r.dutyLine2?.trim()
                      ? [
                          new Paragraph({
                            children: [new TextRun({ text: r.dutyLine2.trim(), size: 19, color: "293B50" })],
                          }),
                        ]
                      : []),
                  ],
                }),
                new TableCell({
                  borders: CELL_BORDER,
                  margins: { top: 80, bottom: 80, left: 100, right: 100 },
                  children: [
                    new Paragraph({
                      children: [new TextRun({ text: r.monthlyRateText || "—", bold: true, size: 19, color: "293B50" })],
                    }),
                  ],
                }),
              ],
            }),
        ),
      ],
    });
  }

  const children: (Paragraph | Table)[] = [
    letterheadTable,
    new Paragraph({
      border: { bottom: { style: BorderStyle.SINGLE, size: 12, color: "C83B50" } },
      spacing: { after: 100 },
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      children: [
        new TextRun({
          text: input.titleLine1 || "MANPOWER SUPPLY QUOTATION",
          bold: true,
          size: 30,
          color: "1C4475",
          font: "Times New Roman",
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      children: [
        new TextRun({
          text: input.titleLine2 || "QUOTATION",
          bold: true,
          size: 28,
          color: "1C4475",
          font: "Times New Roman",
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      border: { bottom: { style: BorderStyle.SINGLE, size: 8, color: "C83B50" } },
      spacing: { after: 140 },
      children: [
        new TextRun({
          text: input.servicesHeadline || "",
          bold: true,
          size: 26,
          color: "C83B50",
        }),
      ],
    }),
  ];

  if (metaTable) {
    children.push(metaTable, new Paragraph({ spacing: { after: 120 } }));
  }

  children.push(
    new Paragraph({
      spacing: { after: 60 },
      children: [
        new TextRun({
          text: input.salutation || "Dear Sir / Madam,",
          bold: true,
          size: 22,
          color: "1C4475",
        }),
      ],
    }),
    new Paragraph({
      spacing: { after: 120 },
      children: [new TextRun({ text: input.introText || "", size: 20, color: "293B50" })],
    }),
    new Paragraph({
      spacing: { after: 80 },
      children: [
        new TextRun({
          text:
            isSecurityGuard || isPerDay
              ? "COMMERCIAL RATE / COST BREAKDOWN"
              : "COMMERCIAL RATE",
          bold: true,
          size: 24,
          color: "214F7F",
        }),
      ],
    }),
    mainTable,
    new Paragraph({ spacing: { after: 80 } }),
    new Paragraph({
      children: [
        new TextRun({ text: "GST: ", bold: true, size: 20, color: "1C4475" }),
        new TextRun({
          text: input.gstNote || "Extra as applicable, as per Government rules.",
          size: 20,
          color: "293B50",
        }),
      ],
    }),
  );

  if (isPerDay && input.quotedDailyRateNote) {
    children.push(
      new Paragraph({
        children: [
          new TextRun({ text: "QUOTED DAILY RATE: ", bold: true, size: 20, color: "1C4475" }),
          new TextRun({ text: input.quotedDailyRateNote, size: 20, color: "293B50" }),
        ],
      }),
    );
  }

  if (isPerDay && input.monthlyBillingNote) {
    children.push(
      new Paragraph({
        children: [
          new TextRun({
            text: `${input.monthlyBillingHeading || "MONTHLY BILLING (26 DAYS):"} `,
            bold: true,
            size: 20,
            color: "1C4475",
          }),
          new TextRun({ text: input.monthlyBillingNote, size: 20, color: "293B50" }),
        ],
      }),
    );
  }

  children.push(
    new Paragraph({
      spacing: { after: 120 },
      children: [
        new TextRun({ text: "Included in the rate: ", bold: true, size: 20, color: "1C4475" }),
        new TextRun({ text: input.includedNote || "", size: 20, color: "293B50" }),
      ],
    }),
    new Paragraph({
      spacing: { after: 60 },
      children: [new TextRun({ text: "BASIC TERMS", bold: true, size: 22, color: "214F7F" })],
    }),
    ...(input.terms || [])
      .map((t) => t.trim())
      .filter(Boolean)
      .map(
        (term) =>
          new Paragraph({
            spacing: { after: 40 },
            children: [
              new TextRun({
                text: `• ${term.replace(/^•\s*/, "")}`,
                size: 19,
                color: "293B50",
              }),
            ],
          }),
      ),
    new Paragraph({
      spacing: { before: 80, after: 280 },
      children: [
        new TextRun({
          text: input.closingText || "We look forward to your confirmation.",
          size: 20,
          color: "293B50",
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.RIGHT,
      children: [
        new TextRun({
          text: input.signatoryOrg || "For OPERATE SERVICES",
          bold: true,
          size: 22,
          color: "1C4475",
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.RIGHT,
      spacing: { after: 240 },
      children: [
        new TextRun({
          text: input.signatoryLine || "Authorized Signatory | Operate Services",
          size: 20,
          color: "293B50",
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      border: { top: { style: BorderStyle.SINGLE, size: 4, color: "D4DEE8" } },
      spacing: { before: 120 },
      children: [
        new TextRun({ text: UNIVERSAL_HEAD_OFFICE_ADDRESS, size: 16, color: "5C6F82" }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      children: [
        new TextRun({ text: UNIVERSAL_HEAD_OFFICE_CONTACT, size: 16, color: "5C6F82" }),
      ],
    }),
  );

  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            margin: { top: 560, bottom: 560, left: 720, right: 720 },
          },
        },
        children,
      },
    ],
  });

  return Buffer.from(await Packer.toBuffer(doc));
}
