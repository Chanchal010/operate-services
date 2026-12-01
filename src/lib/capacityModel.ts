// ============================================================
// OperateServices — Workforce Operational Capacity, Reliever & Payroll Float Model
// Pure B2B Industrial, Fabrication, Shutdown & Manufacturing Manpower Sizing
// ============================================================

export interface SourcingLeadTimeRule {
  category:
    | 'welders_ibr_mig_tig'
    | 'millwright_pipe_fitters'
    | 'khalasi_riggers'
    | 'site_supervisors_hse'
    | 'factory_plant_helpers';
  name: string;
  sourcingLeadTimeDays: { min: number; max: number };
  sourcingLeadTimeLabel: string;
  averageMonthlyGrossCTC: number;
  minTrainingHours: number;
}

export const CAPACITY_RULES = {
  mandatoryRelieverRatio: 1 / 6, // 1 reliever for every 6 shift posts (for 24x7 weekly-offs)
  maxWorkmenPerSupervisor: 18, // Industrial span: max 18-20 floor tradesmen per Foreman/Supervisor
  minPayrollFloatMonths: 2.0, // Minimum 60 days financial liquidity reserve mandatory for SLA continuity
};

export const SOURCING_TIERS: Record<SourcingLeadTimeRule['category'], SourcingLeadTimeRule> = {
  welders_ibr_mig_tig: {
    category: 'welders_ibr_mig_tig',
    name: 'Certified MIG / TIG / 6G IBR Welders',
    sourcingLeadTimeDays: { min: 2, max: 5 },
    sourcingLeadTimeLabel: '2 to 5 Days (Coupon Bench-Tested)',
    averageMonthlyGrossCTC: 29500,
    minTrainingHours: 120,
  },
  millwright_pipe_fitters: {
    category: 'millwright_pipe_fitters',
    name: 'Millwright, Pipe Fitters & Structural Fabricators',
    sourcingLeadTimeDays: { min: 2, max: 5 },
    sourcingLeadTimeLabel: '2 to 5 Days (Blueprint & Alignment Tested)',
    averageMonthlyGrossCTC: 28200,
    minTrainingHours: 120,
  },
  khalasi_riggers: {
    category: 'khalasi_riggers',
    name: 'Certified Riggers & Industrial Khalasi Crews',
    sourcingLeadTimeDays: { min: 1, max: 3 },
    sourcingLeadTimeLabel: '24 to 72 Hours (Immediate Gang Scale)',
    averageMonthlyGrossCTC: 21500,
    minTrainingHours: 72,
  },
  site_supervisors_hse: {
    category: 'site_supervisors_hse',
    name: 'Engineer, Diploma, Safety Supervisors & Foremen',
    sourcingLeadTimeDays: { min: 3, max: 7 },
    sourcingLeadTimeLabel: '3 to 7 Days (DISH/NEBOSH & QA/QC Screened)',
    averageMonthlyGrossCTC: 36500,
    minTrainingHours: 160,
  },
  factory_plant_helpers: {
    category: 'factory_plant_helpers',
    name: 'Industrial Plant Helpers, Loaders & IFC Staff',
    sourcingLeadTimeDays: { min: 1, max: 3 },
    sourcingLeadTimeLabel: '24 to 72 Hours',
    averageMonthlyGrossCTC: 17800,
    minTrainingHours: 64,
  },
};

export interface OperationalHubCapacity {
  hubId: string;
  name: string;
  state: string;
  zone: string;
  clraJurisdiction: 'DIRECT_FORM_VI' | 'CENTRAL_AND_STATE_HUB';
  activeSupervisors: number;
  maxSitesPerSupervisor: number;
  currentDeployedSites: number;
  activeVerifiedWorkmen: number;
  maxWorkmenCapacity: number;
  currentUtilizationPercentage: number;
  monthlyPayrollReserveHeldINR: number;
}

/**
 * Operational Industrial Hub Supply Inventory
 * Represents OperateServices verified ground workforce capacity across Eastern & Pan-India belts.
 */
export const OPERATIONAL_HUBS: OperationalHubCapacity[] = [
  {
    hubId: 'wb-kolkata-howrah',
    name: 'Kolkata Sector V, Howrah Foundries & Dankuni NH-16/19 Belt',
    state: 'West Bengal',
    zone: 'Zone A',
    clraJurisdiction: 'DIRECT_FORM_VI',
    activeSupervisors: 22,
    maxSitesPerSupervisor: 10,
    currentDeployedSites: 142,
    activeVerifiedWorkmen: 1850,
    maxWorkmenCapacity: 2450,
    currentUtilizationPercentage: 75.5,
    monthlyPayrollReserveHeldINR: 68000000, // 6.8 Crore reserve
  },
  {
    hubId: 'wb-durgapur-asansol',
    name: 'Durgapur-Asansol-Burnpur-Jamuria Steel & Power Belt',
    state: 'West Bengal',
    zone: 'Zone B',
    clraJurisdiction: 'DIRECT_FORM_VI',
    activeSupervisors: 18,
    maxSitesPerSupervisor: 8,
    currentDeployedSites: 94,
    activeVerifiedWorkmen: 1320,
    maxWorkmenCapacity: 1800,
    currentUtilizationPercentage: 73.3,
    monthlyPayrollReserveHeldINR: 44000000, // 4.4 Crore reserve
  },
  {
    hubId: 'wb-haldia-purba-medinipur',
    name: 'Haldia Petrochemical, Refinery & Port Industrial Belt',
    state: 'West Bengal',
    zone: 'Zone B',
    clraJurisdiction: 'DIRECT_FORM_VI',
    activeSupervisors: 14,
    maxSitesPerSupervisor: 8,
    currentDeployedSites: 68,
    activeVerifiedWorkmen: 920,
    maxWorkmenCapacity: 1350,
    currentUtilizationPercentage: 68.1,
    monthlyPayrollReserveHeldINR: 31000000,
  },
  {
    hubId: 'or-jh-steel-smelter',
    name: 'Odisha-Jharkhand Steel & Smelter Corridor (Rourkela, Angul, Paradip, Jamshedpur)',
    state: 'Odisha / Jharkhand',
    zone: 'Zone B / Central',
    clraJurisdiction: 'CENTRAL_AND_STATE_HUB',
    activeSupervisors: 20,
    maxSitesPerSupervisor: 8,
    currentDeployedSites: 108,
    activeVerifiedWorkmen: 1480,
    maxWorkmenCapacity: 2100,
    currentUtilizationPercentage: 70.5,
    monthlyPayrollReserveHeldINR: 52000000,
  },
  {
    hubId: 'gj-mh-petro-auto',
    name: 'Gujarat-Maharashtra Heavy Industrial Corridor (Jamnagar, Dahej, Pune-Chakan)',
    state: 'Gujarat / Maharashtra',
    zone: 'Zone A / B',
    clraJurisdiction: 'CENTRAL_AND_STATE_HUB',
    activeSupervisors: 16,
    maxSitesPerSupervisor: 8,
    currentDeployedSites: 86,
    activeVerifiedWorkmen: 1140,
    maxWorkmenCapacity: 1650,
    currentUtilizationPercentage: 69.1,
    monthlyPayrollReserveHeldINR: 41000000,
  },
  {
    hubId: 'cg-tn-power-auto',
    name: 'Chhattisgarh-Tamil Nadu Power & OEM Hub (Raipur, Korba, Sriperumbudur)',
    state: 'Chhattisgarh / Tamil Nadu',
    zone: 'Central / Zone A',
    clraJurisdiction: 'CENTRAL_AND_STATE_HUB',
    activeSupervisors: 12,
    maxSitesPerSupervisor: 8,
    currentDeployedSites: 64,
    activeVerifiedWorkmen: 840,
    maxWorkmenCapacity: 1250,
    currentUtilizationPercentage: 67.2,
    monthlyPayrollReserveHeldINR: 29000000,
  },
];

export interface DeploymentEvaluationRequest {
  hubId: string;
  numberOfPosts: number;
  shiftCoverage: '8h_single' | '12h_single' | '12h_dual' | '24x7_continuous';
  category: SourcingLeadTimeRule['category'];
  clientCreditDays: 30 | 45 | 60;
}

export interface DeploymentEvaluationResult {
  feasible: boolean;
  status:
    | 'FEASIBLE_IMMEDIATE'
    | 'FEASIBLE_WITH_SUPERVISOR_ALLOCATION'
    | 'FEASIBLE_WITH_CREDIT_BACKING'
    | 'CAPACITY_CONSTRAINED';
  hubName: string;
  baseWorkmenNeeded: number;
  relieversNeeded: number;
  totalHeadcountDeployed: number;
  supervisorsRequired: number;
  sourcingLeadTimeLabel: string;
  estimatedMonthlyWageBillINR: number;
  requiredPayrollFloatReserveINR: number;
  advisoryNote: string;
  statutoryChecklist: {
    clraJurisdictionVerified: boolean;
    relieverMandateMet: boolean;
    supervisorRatioWithinLimit: boolean;
    floatBackingSatisfied: boolean;
  };
}

export function evaluateDeploymentFeasibility(
  request: DeploymentEvaluationRequest
): DeploymentEvaluationResult {
  const hub = OPERATIONAL_HUBS.find((h) => h.hubId === request.hubId) || OPERATIONAL_HUBS[0];
  const tier = SOURCING_TIERS[request.category];

  let postsMultiplier = 1;
  let isContinuous24x7 = false;

  switch (request.shiftCoverage) {
    case '8h_single':
      postsMultiplier = 1;
      break;
    case '12h_single':
      postsMultiplier = 1.5;
      break;
    case '12h_dual':
      postsMultiplier = 2;
      break;
    case '24x7_continuous':
      postsMultiplier = 3;
      isContinuous24x7 = true;
      break;
  }

  const baseWorkmen = Math.ceil(request.numberOfPosts * postsMultiplier);
  const relievers = isContinuous24x7
    ? Math.ceil(baseWorkmen * CAPACITY_RULES.mandatoryRelieverRatio)
    : 0;
  const totalHeadcount = baseWorkmen + relievers;

  const supervisorsNeeded = Math.max(
    1,
    Math.ceil(totalHeadcount / CAPACITY_RULES.maxWorkmenPerSupervisor)
  );

  const creditMonths = Math.max(CAPACITY_RULES.minPayrollFloatMonths, request.clientCreditDays / 30);
  const monthlyWageBill = totalHeadcount * tier.averageMonthlyGrossCTC;
  const requiredFloat = Math.round(monthlyWageBill * creditMonths);

  const availableWorkmenCapacity = hub.maxWorkmenCapacity - hub.activeVerifiedWorkmen;
  const availableSupervisorsCapacity =
    hub.activeSupervisors * hub.maxSitesPerSupervisor - hub.currentDeployedSites;

  let status: DeploymentEvaluationResult['status'] = 'FEASIBLE_IMMEDIATE';
  let advisoryNote = `Deployment fully feasible within ${hub.name}. Mobilisation SLA: ${tier.sourcingLeadTimeLabel}.`;

  if (totalHeadcount > availableWorkmenCapacity) {
    status = 'CAPACITY_CONSTRAINED';
    advisoryNote = `Requested headcount (${totalHeadcount}) exceeds immediate unallocated bench (${availableWorkmenCapacity}). Requires phased trade recruitment wave of ${tier.sourcingLeadTimeDays.max + 4} days.`;
  } else if (availableSupervisorsCapacity < 1) {
    status = 'FEASIBLE_WITH_SUPERVISOR_ALLOCATION';
    advisoryNote = `Deployment feasible with assignment of 1 dedicated Foreman / Site Supervisor maintaining the 1:18 supervision ratio.`;
  } else if (request.clientCreditDays > 60) {
    status = 'FEASIBLE_WITH_CREDIT_BACKING';
    advisoryNote = `Extended credit terms (${request.clientCreditDays} days) require corporate treasury float backing of ₹${(requiredFloat / 100000).toFixed(1)} Lakhs.`;
  }

  return {
    feasible: status !== 'CAPACITY_CONSTRAINED',
    status,
    hubName: hub.name,
    baseWorkmenNeeded: baseWorkmen,
    relieversNeeded: relievers,
    totalHeadcountDeployed: totalHeadcount,
    supervisorsRequired: supervisorsNeeded,
    sourcingLeadTimeLabel: tier.sourcingLeadTimeLabel,
    estimatedMonthlyWageBillINR: monthlyWageBill,
    requiredPayrollFloatReserveINR: requiredFloat,
    advisoryNote,
    statutoryChecklist: {
      clraJurisdictionVerified: Boolean(hub.clraJurisdiction),
      relieverMandateMet: !isContinuous24x7 || relievers > 0,
      supervisorRatioWithinLimit:
        totalHeadcount / supervisorsNeeded <= CAPACITY_RULES.maxWorkmenPerSupervisor,
      floatBackingSatisfied: hub.monthlyPayrollReserveHeldINR >= requiredFloat,
    },
  };
}

export interface PlanningSensitivityScenario {
  scenarioName: 'Conservative' | 'Base' | 'Stretch';
  description: string;
  qualifiedLeadsPerMonth: number;
  proposalSubmissionRate: number;
  proposalsSubmittedPerMonth: number;
  contractWinRate: number;
  contractsWonPerMonth: number;
  averageWorkersPerContract: number;
  monthlyNewHeadcount: number;
  cumulative12MonthHeadcount: number;
  averageMonthlyContractValueINR: number;
  cumulative12MonthARR_INR: number;
  requiredPayrollFloatReserveINR: number;
  newSupervisorsRequiredPerYear: number;
}

export const SENSITIVITY_SCENARIOS: PlanningSensitivityScenario[] = [
  {
    scenarioName: 'Conservative',
    description: 'Single-site fabrication & factory maintenance contracts with 30-day billing cycles.',
    qualifiedLeadsPerMonth: 10,
    proposalSubmissionRate: 0.4,
    proposalsSubmittedPerMonth: 4,
    contractWinRate: 0.1,
    contractsWonPerMonth: 0.4,
    averageWorkersPerContract: 12,
    monthlyNewHeadcount: 4.8,
    cumulative12MonthHeadcount: 58,
    averageMonthlyContractValueINR: 280000,
    cumulative12MonthARR_INR: 15900000,
    requiredPayrollFloatReserveINR: 2650000,
    newSupervisorsRequiredPerYear: 4,
  },
  {
    scenarioName: 'Base',
    description: 'Industrial corridor turnaround crews, GeM contracts & multi-trade factory staffing.',
    qualifiedLeadsPerMonth: 25,
    proposalSubmissionRate: 0.5,
    proposalsSubmittedPerMonth: 12.5,
    contractWinRate: 0.15,
    contractsWonPerMonth: 1.88,
    averageWorkersPerContract: 24,
    monthlyNewHeadcount: 45,
    cumulative12MonthHeadcount: 540,
    averageMonthlyContractValueINR: 560000,
    cumulative12MonthARR_INR: 148000000,
    requiredPayrollFloatReserveINR: 24600000,
    newSupervisorsRequiredPerYear: 30,
  },
  {
    scenarioName: 'Stretch',
    description: 'Large 200+ workmen steel/refinery turnarounds & Pan-India EPC manpower packages.',
    qualifiedLeadsPerMonth: 50,
    proposalSubmissionRate: 0.55,
    proposalsSubmittedPerMonth: 27.5,
    contractWinRate: 0.2,
    contractsWonPerMonth: 5.5,
    averageWorkersPerContract: 40,
    monthlyNewHeadcount: 220,
    cumulative12MonthHeadcount: 2640,
    averageMonthlyContractValueINR: 950000,
    cumulative12MonthARR_INR: 627000000,
    requiredPayrollFloatReserveINR: 104500000,
    newSupervisorsRequiredPerYear: 147,
  },
];
