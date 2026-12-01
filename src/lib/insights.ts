export interface InsightArticle {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  author: {
    name: string;
    role: string;
  };
  keywords: string[];
  content: {
    lead: string;
    sections: {
      heading: string;
      body: string[];
      callout?: { title: string; text: string };
      keyTakeaways?: string[];
    }[];
  };
}

export const ACS_INSIGHTS: InsightArticle[] = [
  {
    slug: 'principal-employer-pf-esic-liability',
    title: 'Principal Employer Liability Under EPF Section 7A & CLRA Section 21(4): A Risk Guide',
    excerpt:
      'Why Chief Operating Officers, Plant Heads, and Procurement Committees face strict statutory liability for unregistered fabrication and manpower sub-contractors.',
    date: 'November 2026',
    readTime: '6 min read',
    category: 'Legal & Compliance',
    author: {
      name: 'CLRA & Statutory Payroll Desk',
      role: 'Compliance & Audit Practice, OperateServices',
    },
    keywords: [
      'Principal Employer liability EPF 7A',
      'CLRA Section 21(4) wage recovery',
      'industrial manpower compliance India',
      'ESIC 45A factory contractor audit',
    ],
    content: {
      lead: 'Under Section 7A of the Employees’ Provident Funds and Miscellaneous Provisions Act, 1952 and Section 21(4) of the CLRA Act, the Principal Employer bears joint and several liability for wage or statutory deposit defaults committed by third-party welding, fitting, facility, and loading contractors.',
      sections: [
        {
          heading: 'The Doctrine of Principal Employer Co-Liability',
          body: [
            'Many plant directors assume engaging an independent erection or factory contractor insulates them from statutory labour liabilities. Under Indian labour jurisprudence, this assumption is false.',
            'If a sub-contractor fails to deposit the 12% employee share, 13% employer EPF contribution, or 3.25% ESIC share, the EPFO Assessing Officer can freeze the Principal Employer’s commercial bank accounts under Section 8F.',
          ],
          callout: {
            title: 'Statutory Rule',
            text: 'Compliance liability attaches to the physical establishment where welders, fitters, Khalasis, or cleaners worked, regardless of contractor indemnity clauses.',
          },
        },
        {
          heading: 'The 3-Step Monthly Audit Protocol',
          body: [
            'Step 1: Demand the site-specific Electronic Challan cum Return (ECR) listing UANs matching the exact biometric roster deployed at your plant.',
            'Step 2: Reconcile the Transaction Reference Return Number (TRRN) against an authorized bank debit confirmation to eliminate dummy challans.',
            'Step 3: Tie vendor invoice clearance directly to verified prior-month EPF, ESIC, and NEFT bank salary disbursement proof.',
          ],
          keyTakeaways: [
            'Reject lump-sum company-wide challans without site-specific worker UAN schedules.',
            'Verify CLRA Form-VI licensing capacity covers total daily contract headcount.',
            'Mandate Form 35 medical fitness records before issuing hot-work or height gate passes.',
          ],
        },
      ],
    },
  },
  {
    slug: 'west-bengal-minimum-wages-zone-a-zone-b',
    title: 'West Bengal Minimum Wage Revisions 2026: Zone A vs Zone B Engineering & Factory Budgeting',
    excerpt:
      'Detailed breakdown of West Bengal Labour Commissioner VDA notifications for Engineering, Warehousing, and Commercial Manpower across Zone A and Zone B.',
    date: 'November 2026',
    readTime: '6 min read',
    category: 'Regulatory Compliance',
    author: {
      name: 'OperateServices Wage Advisory',
      role: 'Statutory Payroll & Costing Unit',
    },
    keywords: [
      'West Bengal Minimum Wages 2026',
      'Zone A vs Zone B engineering wages',
      'WB Labour Gazette VDA',
      'factory fitter welder salary Kolkata Durgapur',
    ],
    content: {
      lead: 'West Bengal classifies statutory minimum wages for factory and industrial manpower into Zone A (Municipal Corporations, Howrah, Durgapur, Asansol, Haldia SEZs) and Zone B (Non-municipal industrial panchayat pockets).',
      sections: [
        {
          heading: 'Zonal Classification Differences Across Corridors',
          body: [
            'Zone A covers Kolkata Municipal Corporation, Salt Lake/New Town, Howrah, Durgapur, Asansol, Siliguri, Haldia, and Kharagpur industrial estates.',
            'Zone B governs rural/gram-panchayat industrial pockets such as outer Bankura, Purulia, and non-municipal highway logistics parks.',
          ],
        },
        {
          heading: 'Mandatory Statutory Multipliers & Factories Act Overtime',
          body: [
            'Compliant rate cards must incorporate: Basic Wage + VDA (revised every January & July), 13.00% EPF, 3.25% ESIC (or Workmen Compensation where gross exceeds ₹21,000), 8.33% Statutory Bonus, 4.81% Gratuity accrual, and 2x basic+DA overtime per Section 59 of the Factories Act, 1948.',
          ],
          keyTakeaways: [
            'Audit rate cards semi-annually after January 1 and July 1 WB Labour Commissioner VDA circulars.',
            'Budget ~8–10% higher statutory floors in Zone A hubs compared to Zone B blocks.',
          ],
        },
      ],
    },
  },
  {
    slug: 'gem-4-manpower-procurement-3-85-service-charge',
    title: 'GeM 4.0 & PSU Manpower Procurement: Navigating the 3.85% Service Charge Floor & CLRA Audits',
    excerpt:
      'Procurement guide for PSU and enterprise committees evaluating industrial manpower, fabrication, and facility contracts under DoE OM No. F.6/1/2023-PPD.',
    date: 'November 2026',
    readTime: '7 min read',
    category: 'Public Procurement',
    author: {
      name: 'Tender Operations Cell',
      role: 'B2G & Enterprise Bidding Practice, OperateServices',
    },
    keywords: [
      'GeM manpower procurement 3.85 percent',
      'DoE OM F.6/1/2023-PPD',
      'PSU contract labour tender checklist',
      'CLRA Form-VI GeM compliance',
    ],
    content: {
      lead: 'Under Ministry of Finance Office Memorandum No. F.6/1/2023-PPD, GeM 4.0 manpower tenders enforce a mandatory 3.85% minimum administrative service-charge floor to curb predatory sub-statutory bidding and shift abandonment.',
      sections: [
        {
          heading: 'Why Sub-Statutory 0.01% Bidding Collapsed',
          body: [
            'Unorganized contractors historically quoted 0.01% service charges to win L1 status, then illegally skimmed EPF shares, PPE allowances, and overtime wages from technicians and helpers — triggering strikes and CAG audit objections.',
          ],
        },
        {
          heading: 'Pre-Qualification Controls for Technical Envelopes',
          body: [
            'Modern PSU and corporate RFPs combine the 3.85% floor with objective qualification filters: active State/Central CLRA Form-VI licenses, ISO 45001:2018 HSE systems, CA-certified UDIN turnover statements, and 60-day payroll float reserves.',
          ],
          keyTakeaways: [
            'Bids quoting under 3.85% administrative charge are rejected automatically on GeM.',
            'Verify ISO 45001, CLRA Form-VI, and UDIN-certified liquidity before awarding high-headcount packages.',
          ],
        },
      ],
    },
  },
  {
    slug: 'ibr-6g-welder-testing-and-plant-shutdown-mobilization',
    title: '6G IBR Welder Qualification, <2% NDT Rework SLAs & 48-Hour Shutdown Turnaround Mobilization',
    excerpt:
      'How heavy steel plants, refineries, and captive power stations structure balanced 226+ workmen turnaround rosters across Welders, MW Fitters, Riggers, Khalasis, and Safety Supervisors.',
    date: 'November 2026',
    readTime: '8 min read',
    category: 'Shutdown & Turnaround Engineering',
    author: {
      name: 'Engineering Turnaround Desk',
      role: 'Mechanical & NDT Quality Assurance, OperateServices',
    },
    keywords: [
      '6G IBR welder trade test checklist',
      'plant shutdown turnaround manpower ratio',
      'khalasi rigger millwright fitter mobilization',
      'ASME Sec IX NDT pass rate India',
    ],
    content: {
      lead: 'Planned Annual Turnarounds (TAR) and boiler overhauls across integrated steel, power, and petrochemical sites succeed or fail on multi-trade crew synchronization — pairing coupon-tested welders and Millwright Fitters with high-volume Khalasi/Rigger support under Engineer and Safety supervision.',
      sections: [
        {
          heading: 'Why Pre-Deployment Coupon Testing Eliminates Critical-Path Delays',
          body: [
            'A single failed radiography (RT) joint on high-pressure boiler tubes or SS 316 process piping halts downstream hydrotesting by 12 to 24 hours. OperateServices mandates workshop ASME Sec IX / IBR 3G/4G/6G coupon testing alongside ultrasonic/DP inspection prior to gate mobilization.',
          ],
        },
        {
          heading: 'Benchmarking a Full-Scale 232-Personnel Turnaround Roster (226 Workmen + 6 Staff)',
          body: [
            'Proven enterprise shutdown deployments balance skilled mechanical trades with heavy shifting muscle: 30 Certified Welders, 4 Millwright Fitters, 15 Mechanical/Pipe Fitters, 3 Fabricators, 25 SWL Riggers, 75 Khalasis, 50 Helpers, and 2 Electricians, guided by 5 Foremen, 4 Safety Supervisors, 4 Diploma Supervisors, and 3 Engineer Supervisors.',
            'Pre-screening all personnel with Form 35 medical clearances, Aadhaar KYC, ESIC Pehchan cards, and FR/harness PPE kits enables complete Day-1 PTW issuance inside operating steel and refinery corridors.',
          ],
          keyTakeaways: [
            'Enforce a <=2% NDT radiography rework threshold on contracted welding teams.',
            'Bundle NEBOSH/DISH Safety Supervisors and Foremen directly with Khalasi/Rigger squads.',
            'Submit Form 35 medicals and ESIC files 48 hours before shutdown gate opening.',
          ],
        },
      ],
    },
  },
];

export const INSIGHTS = ACS_INSIGHTS;

export function getAllInsights(): InsightArticle[] {
  return ACS_INSIGHTS;
}

export function getInsightBySlug(slug: string): InsightArticle | undefined {
  return ACS_INSIGHTS.find((i) => i.slug === slug);
}
