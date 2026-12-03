// src/lib/industrial-wages.ts
// Pan-India Heavy Industry Statutory & Market CTC Reference Engine
// Covers Odisha, Jharkhand, Chhattisgarh, Gujarat & Tamil Nadu manufacturing/refinery/steel hubs

export type IndustrialStateCode = 'OR' | 'JH' | 'CG' | 'GJ' | 'TN' | 'CENTRAL';

export interface IndustrialTradeBenchmark {
  tradeSlug: string;
  tradeName: string;
  ncoCode: string;
  skillTier: 'Unskilled' | 'Semi-Skilled' | 'Skilled' | 'Highly Skilled / Supervisory';
  baseMonthlyRange: { min: number; max: number };
  includesChecklist: string[];
}

export const INDUSTRIAL_TRADE_BENCHMARKS: IndustrialTradeBenchmark[] = [
  {
    tradeSlug: 'certified-welder',
    tradeName: 'Certified Welder (MIG / TIG / 6G IBR / ARC)',
    ncoCode: 'NCO 7212.01',
    skillTier: 'Highly Skilled / Supervisory',
    baseMonthlyRange: { min: 30000, max: 42000 },
    includesChecklist: ['3G/4G/6G Test Coupon Verified', 'EPF 13% + WC Act Cover', 'FR Apron, Auto-Helmet & Leather Gloves'],
  },
  {
    tradeSlug: 'millwright-fitter',
    tradeName: 'Millwright Fitter (MW Fitter — Rotating Equipment)',
    ncoCode: 'NCO 7233.01',
    skillTier: 'Highly Skilled / Supervisory',
    baseMonthlyRange: { min: 38000, max: 44000 },
    includesChecklist: ['Dial-Gauge & Laser Shaft Alignment', 'Turbine/Compressor/Gearbox Overhaul', 'LOTO Certified'],
  },
  {
    tradeSlug: 'mechanical-pipe-fitter',
    tradeName: 'Mechanical & Piping Fitter',
    ncoCode: 'NCO 7126.01',
    skillTier: 'Skilled',
    baseMonthlyRange: { min: 34000, max: 40000 },
    includesChecklist: ['Isometric Drawing Fit-Up', 'Flange Torqueing & Valve Overhaul', 'Full PPE & Harness Kit'],
  },
  {
    tradeSlug: 'structural-fabricator',
    tradeName: 'Heavy Structural & Piping Fabricator',
    ncoCode: 'NCO 7214.01',
    skillTier: 'Highly Skilled / Supervisory',
    baseMonthlyRange: { min: 38000, max: 45000 },
    includesChecklist: ['Plate Rolling & Beveling', 'Conveyor Galleries & Pipe Racks', 'ESIC / WC Coverage'],
  },
  {
    tradeSlug: 'certified-rigger',
    tradeName: 'Certified Rigger & Crane Signalman',
    ncoCode: 'NCO 7215.01',
    skillTier: 'Skilled',
    baseMonthlyRange: { min: 24000, max: 30000 },
    includesChecklist: ['SWL Load Charts & IS 13367 Signals', 'EOT/Hydra Heavy Erection Rigging', 'Anchor Hook & Helmet Kit'],
  },
  {
    tradeSlug: 'khalasi-erection-crew',
    tradeName: 'Khalasi & Heavy Machinery Shifting Gang',
    ncoCode: 'NCO 9329.02',
    skillTier: 'Semi-Skilled',
    baseMonthlyRange: { min: 20000, max: 24000 },
    includesChecklist: ['1T–20T Chain-Pulley & Winch Handling', 'Mill House & Rolling Stand Rigging Assist', 'Day-1 ESIC & PPE'],
  },
  {
    tradeSlug: 'site-foreman',
    tradeName: 'Mechanical / Erection Shift Foreman',
    ncoCode: 'NCO 3122.01',
    skillTier: 'Highly Skilled / Supervisory',
    baseMonthlyRange: { min: 30000, max: 38000 },
    includesChecklist: ['PTW Coordination & Shift Rostering', 'Inch-Dia / Tonnage Progress Logs', 'EPF + WC Protection'],
  },
  {
    tradeSlug: 'safety-supervisor',
    tradeName: 'Safety Supervisor (HSE / NEBOSH / IOSH)',
    ncoCode: 'NCO 3257.01',
    skillTier: 'Highly Skilled / Supervisory',
    baseMonthlyRange: { min: 28000, max: 38000 },
    includesChecklist: ['Hot-Work & Confined Space Audits', 'Factories Act & Factories Act OH&S Toolbox Talks', 'Incident Zero Reporting'],
  },
  {
    tradeSlug: 'diploma-engineer-supervisor',
    tradeName: 'Diploma & B.Tech Engineer Site Supervisor',
    ncoCode: 'NCO 3115.01',
    skillTier: 'Highly Skilled / Supervisory',
    baseMonthlyRange: { min: 26000, max: 52000 },
    includesChecklist: ['BOQ Reconciliation & QA/QC Docs', 'WPS/PQR & NDT Coordination', 'Digital DPR Reporting'],
  },
  {
    tradeSlug: 'industrial-electrician',
    tradeName: 'Licensed HT/LT Industrial Electrician',
    ncoCode: 'NCO 7411.01',
    skillTier: 'Skilled',
    baseMonthlyRange: { min: 26000, max: 36000 },
    includesChecklist: ['State Wireman License Verified', 'Welding Rectifier & 11kV/415V Distribution', 'Class-0 Insulated PPE'],
  },
  {
    tradeSlug: 'factory-plant-helper',
    tradeName: 'Factory Production & Plant Helper',
    ncoCode: 'NCO 9329.01',
    skillTier: 'Unskilled',
    baseMonthlyRange: { min: 17500, max: 20500 },
    includesChecklist: ['Form 35 Medical Fitness Check', 'Fettling/Grinding/5S Line Support', 'NEFT Wages by 7th'],
  },
];

export interface HeavyStateGazette {
  code: IndustrialStateCode;
  stateName: string;
  zoneLabel: string;
  gazettePeriod: string;
  authority: string;
  monthlyFloor: {
    unskilled: number;
    semiSkilled: number;
    skilled: number;
    highlySkilled: number;
  };
}

export const PAN_INDIA_HEAVY_GAZETTES: HeavyStateGazette[] = [
  {
    code: 'OR',
    stateName: 'Odisha',
    zoneLabel: 'Industrial & Mining Sphere (Rourkela, Kalinganagar, Angul, Jharsuguda, Paradip)',
    gazettePeriod: 'April 2026 – September 2026',
    authority: 'Labour & ESI Department, Govt. of Odisha',
    monthlyFloor: { unskilled: 12012, semiSkilled: 13312, skilled: 14612, highlySkilled: 15912 },
  },
  {
    code: 'JH',
    stateName: 'Jharkhand',
    zoneLabel: 'Industrial Belt (Jamshedpur Adityapur, Bokaro, Dhanbad, Ranchi)',
    gazettePeriod: 'April 2026 – September 2026',
    authority: 'Dept. of Labour, Employment & Training, Jharkhand',
    monthlyFloor: { unskilled: 11960, semiSkilled: 12870, skilled: 16510, highlySkilled: 18980 },
  },
  {
    code: 'CG',
    stateName: 'Chhattisgarh',
    zoneLabel: 'Zone A Steel & Thermal Power (Bhilai, Raipur, Korba, Raigarh)',
    gazettePeriod: 'April 2026 – September 2026',
    authority: 'Labour Commissioner, Govt. of Chhattisgarh',
    monthlyFloor: { unskilled: 11050, semiSkilled: 11960, skilled: 13130, highlySkilled: 14430 },
  },
  {
    code: 'GJ',
    stateName: 'Gujarat',
    zoneLabel: 'Zone I Refinery, Petrochem & Engineering (Jamnagar, Hazira, Dahej, Vadodara, Sanand)',
    gazettePeriod: 'April 2026 – September 2026',
    authority: 'Commissioner of Labour, Govt. of Gujarat',
    monthlyFloor: { unskilled: 12324, semiSkilled: 12636, skilled: 12974, highlySkilled: 13520 },
  },
  {
    code: 'TN',
    stateName: 'Tamil Nadu',
    zoneLabel: 'Zone A Auto, Thermal & Port Belt (Sriperumbudur, Oragadam, Hosur, Ennore)',
    gazettePeriod: 'April 2026 – March 2027',
    authority: 'Govt. of Tamil Nadu Labour Welfare Dept.',
    monthlyFloor: { unskilled: 12610, semiSkilled: 13650, skilled: 14950, highlySkilled: 16640 },
  },
];
