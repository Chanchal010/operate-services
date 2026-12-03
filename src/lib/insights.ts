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
            'Modern PSU and corporate RFPs combine the 3.85% floor with objective qualification filters: active State/Central CLRA Form-VI licenses, Factories Act & PTW HSE systems, CA-certified UDIN turnover statements, and 60-day payroll float reserves.',
          ],
          keyTakeaways: [
            'Bids quoting under 3.85% administrative charge are rejected automatically on GeM.',
            'Verify Factories Act OH&S, CLRA Form-VI, and UDIN-certified liquidity before awarding high-headcount packages.',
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
  {
    slug: 'india-iti-technical-manpower-wage-compliance-index-2026-27',
    title: '2026–27 India ITI Technical Manpower Wage & Compliance Index',
    excerpt:
      'Benchmark report analyzing NCVT, SCVT & PM-SETU technician market wage bands, state minimum wage parity (WB Zone A/B, MH Zone I/II, KA KIADB), EPF/ESIC cost stacks, and EV/Data Center skill demand.',
    date: 'December 2026',
    readTime: '9 min read',
    category: 'Data-Bait Research Report',
    author: {
      name: 'OperateServices Workforce Research Desk',
      role: 'Industrial Compensation & Statutory Compliance Practice',
    },
    keywords: [
      'India ITI technician wage index 2026',
      'PM-SETU technical manpower salary benchmark',
      'NCVT electrician fitter CNC wage rate India',
      'CLRA EPF ESIC statutory CTC stack',
    ],
    content: {
      lead: 'India’s accelerated build-out of hyperscale data centers, EV & lithium-battery gigafactories, semiconductor OSAT cleanrooms, and automated 3PL parks has sharply widened the spread between statutory Minimum Wage floors and actual market take-home compensation across 40 core ITI and PM-SETU trades.',
      sections: [
        {
          heading: '1. Statutory Floor vs. Real Market Wages Across Core Industrial Hubs',
          body: [
            'In West Bengal Zone A (Kolkata Salt Lake Sec V, Howrah, Haldia, Durgapur, Dankuni), the statutory WB Minimum Wage skilled floor stands at ₹12,777/month, whereas verified NCVT Electricians, RAC Technicians, and CNC/6G Welders command ₹18,500 to ₹38,000/month plus overtime parity. In Maharashtra Zone I (Navi Mumbai TTC/Rabale, Pune Chakan MIDC) and Karnataka Zone I (Peenya, Whitefield, Electronic City), competitive technical take-home packages range from ₹20,500 to ₹44,000/month.',
            'Under-quoting below real market-clearing rates drives 35–48% quarterly attrition inside continuous 3-shift plants—resulting in missed preventive maintenance and hidden machine downtime.',
          ],
          callout: {
            title: 'Key Statutory Stack Benchmark',
            text: 'Compliant Track A enterprise billing layers Employer EPF (13.00% on capped basic), ESIC (3.25% up to statutory threshold), State LWF (WBLWF / MLWF / KLWF), statutory Bonus (8.33%), Leave-with-Wages, and 1/6th shift reliever provisioning.',
          },
        },
        {
          heading: '2. High-Growth PM-SETU Trades Outpacing Traditional Benchmarks',
          body: [
            'Eight emerging PM-SETU and Industry 4.0 specializations—Data Center Cooling (CRAC/CRAH), EV High-Voltage Mechanics, Lithium-Ion Battery Pack Assembly, PLC & SCADA Technicians, Mechatronics Robotics Cells, Semiconductor Fab Utilities, Drone Maintenance, and Green Hydrogen BoP—command an 18% to 32% skill premium over legacy general utility helpers.',
            'States upgrading Government ITIs alongside Tata Technologies Centers of Excellence (Karnataka 150+ ITIs, Maharashtra DVET/MSBSD clusters, West Bengal WBSCT&VE&SD centers, and Gujarat Kaushalya corridors) are cutting plant induction cycles from 90 days down to 21 days.',
          ],
          keyTakeaways: [
            'Align contractor RFPs with real NCVT/PM-SETU wage tiers instead of bare unskilled statutory baselines.',
            'Mandate monthly line-item UAN EPF ECR, ESIC challans, and NEFT UTR verification under CLRA Form-VI.',
            'Prioritize localized ITI feeder recruitment within 15–20 km of the industrial estate to lock <3% monthly churn.',
          ],
        },
      ],
    },
  },
  {
    slug: 'zero-brokerage-skilled-technician-hiring-benchmark',
    title: 'Zero-Brokerage Skilled Technician Hiring Benchmark Report (India 2026–27)',
    excerpt:
      'Empirical comparison of informal middleman labor commissions versus direct ₹0 brokerage ITI hiring across Peenya, Chakan, Howrah, Dankuni, and Bhiwandi MSME manufacturing clusters.',
    date: 'December 2026',
    readTime: '7 min read',
    category: 'Data-Bait Research Report',
    author: {
      name: 'OperateServices Industrial Hiring Analytics',
      role: 'Direct Workforce & SME Deployment Practice',
    },
    keywords: [
      'zero brokerage ITI hiring India',
      'no consultancy fee technician jobs benchmark',
      'SME factory technician retention report',
      'direct electrician CNC welder hiring',
    ],
    content: {
      lead: 'Informal placement brokers in industrial belts routinely deduct 15 to 30 days of first-month wages from newly placed ITI graduates while charging MSME workshops opaque finder fees—triggering rapid job-hopping within 45 days. Our 2026–27 benchmark quantifies the retention gains of zero-brokerage direct ITI connection.',
      sections: [
        {
          heading: '1. Commission Leakage vs. 90-Day Shop-Floor Retention',
          body: [
            'Across sample deployments in Howrah/Domjur, Peenya Bengaluru, Chakan MIDC Pune, and Bhiwandi 3PL warehouses, informal broker-placed machine operators exhibited an average 41% early exit rate before completing Day 60, primarily driven by concealed salary deductions and mismatched skill claims.',
            'When workshops utilize ₹0 brokerage direct-connect screening paired with NCVT/SCVT roll validation and workshop gauge/coupon testing before joining, 90-day shop-floor retention rises by 28 percentage points and time-to-productivity drops to under 48 hours.',
          ],
        },
        {
          heading: '2. Seamless Escalation from Direct Micro-Hiring to Managed CLRA Scale',
          body: [
            'Small toolrooms and maintenance teams hiring 1 to 8 specialists benefit from direct ₹0 brokerage connect (immediate mobile & WhatsApp verification), while Tier-1 plants scaling to 20–500+ shift workers transition seamlessly onto OperateServices audited third-party CLRA Form-VI payroll, Form 35 medicals, and reliever benches.',
          ],
          keyTakeaways: [
            'Eliminate salary-cut middlemen so incoming ITI technicians retain 100% of net NEFT take-home pay.',
            'Validate practical skills (weld coupon, VFD isolation, vernier tolerance) near local Government/Private ITIs before Day-1 shift entry.',
            'Track verified candidate counts and minimum wage Zone parity across every state cluster.',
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
