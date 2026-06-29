// API abstraction layer — swap mock implementations for real endpoints

export interface Address {
  uprn: string;
  line1: string;
  line2?: string;
  town: string;
  county?: string;
  postcode: string;
  label: string;
}

export interface EnergyDetails {
  electricity: {
    monthlyCost: number;
    annualCost: number;
    monthlyKwh: number;
    annualKwh: number;
    supplier: string;
    tariff: string;
  };
  gas: {
    monthlyCost: number;
    annualCost: number;
    monthlyKwh: number;
    annualKwh: number;
    supplier: string;
    tariff: string;
  };
  totalAnnualCost: number;
  co2TonnesPerYear: number;
}

export interface Tariff {
  id: string;
  supplier: string;
  supplierLogo: string;
  tariffName: string;
  contractType: "Variable" | "Fixed";
  durationMonths?: number;
  electricity: {
    unitRatePence: number;
    standingChargePence: number;
    exitFee: number;
    paymentMethod: string;
  };
  gas: {
    unitRatePence: number;
    standingChargePence: number;
    exitFee: number;
    paymentMethod: string;
  };
  estimatedMonthly: number;
  estimatedAnnual: number;
  savingVsCurrent: number; // negative = extra cost
  canSwitchTo: boolean;
  badge?: string;
}

export interface Recommendation {
  type: "heatpump" | "solar" | "ev" | "hh";
  title: string;
  icon: string;
  annualSaving: number;
  annualKwhReduction: number;
  co2KgPerYear: number;
  upfrontCost: number;
  governmentGrant: number;
  paybackYears: number;
  costReductionPct?: number;
  assetLifeYears: number;
}

export interface HHDataPoint {
  timestamp: string; // ISO 8601
  kwh: number;
}

export interface HHTariff {
  id: string;
  name: string;
  provider: string;
  ratesPence: number[]; // 48 half-hour slots, index 0 = 00:00–00:30
  cheapSlots?: number[]; // indices of cheap-rate slots
  cheapRatePence?: number;
  standardRatePence?: number;
  description: string;
  bestFor: string;
}

export interface Profile {
  id: string;
  label: string;
  icon: string;
  description: string;
  characteristics: string[];
  populationPercent: number;
  typicalAnnualKwh: number;
  typicalAnnualGasKwh: number;
  weekendFactor: number;
  baseLoadFraction: number;
}

export async function getProfiles(): Promise<Profile[]> {
  const res = await fetch(
    "https://mhitggaobahvpk55sq3bwenkxa0gkplz.lambda-url.eu-west-1.on.aws/api/profiles",
    { headers: { accept: "application/json" } }
  );
  if (!res.ok) throw new Error("Failed to fetch profiles");
  const data = await res.json();
  return data.profiles as Profile[];
}

// ── Mock implementations ──────────────────────────────────────────────────────

export async function getAddresses(postcode: string): Promise<Address[]> {
  await delay(300);
  const pc = postcode.toUpperCase().replace(/\s/g, "");
  return [
    { uprn: "100021234567", line1: "1 Brandon Crescent", town: "Shaw", county: "Oldham", postcode: "OL2 7YB", label: "1, Brandon Crescent, Shaw, Oldham, OL2 7YB" },
    { uprn: "100021234568", line1: "2 Brandon Crescent", town: "Shaw", county: "Oldham", postcode: "OL2 7YB", label: "2, Brandon Crescent, Shaw, Oldham, OL2 7YB" },
    { uprn: "100021234569", line1: "3 Brandon Crescent", town: "Shaw", county: "Oldham", postcode: "OL2 7YB", label: "3, Brandon Crescent, Shaw, Oldham, OL2 7YB" },
    { uprn: "100021234570", line1: "4 Brandon Crescent", town: "Shaw", county: "Oldham", postcode: "OL2 7YB", label: "4, Brandon Crescent, Shaw, Oldham, OL2 7YB" },
  ].filter(() => pc.length >= 3);
}

export async function getEnergyDetails(uprn: string): Promise<EnergyDetails> {
  await delay(400);
  return {
    electricity: {
      monthlyCost: 49.45,
      annualCost: 593.40,
      monthlyKwh: 166,
      annualKwh: 1989,
      supplier: "Octopus Energy",
      tariff: "Flexible Octopus",
    },
    gas: {
      monthlyCost: 72.48,
      annualCost: 869.76,
      monthlyKwh: 1192,
      annualKwh: 14300,
      supplier: "Octopus Energy",
      tariff: "Flexible Octopus",
    },
    totalAnnualCost: 1463.11,
    co2TonnesPerYear: 2.62,
  };
}

export async function getQuotes(uprn: string): Promise<Tariff[]> {
  await delay(600);
  return [
    {
      id: "so-green-tracker",
      supplier: "So Energy",
      supplierLogo: "SO",
      tariffName: "So Green Tracker",
      contractType: "Variable",
      durationMonths: 12,
      electricity: { unitRatePence: 23.76, standingChargePence: 47.61, exitFee: 50, paymentMethod: "Monthly Direct Debit" },
      gas: { unitRatePence: 5.41, standingChargePence: 29.22, exitFee: 50, paymentMethod: "Monthly Direct Debit" },
      estimatedMonthly: 127.22,
      estimatedAnnual: 1526.64,
      savingVsCurrent: -63.58,
      canSwitchTo: true,
      badge: "DD Exit",
    },
    {
      id: "so-flex",
      supplier: "So Energy",
      supplierLogo: "SO",
      tariffName: "So Flex",
      contractType: "Variable",
      electricity: { unitRatePence: 24.50, standingChargePence: 48.00, exitFee: 0, paymentMethod: "Monthly Direct Debit" },
      gas: { unitRatePence: 5.80, standingChargePence: 30.00, exitFee: 0, paymentMethod: "Monthly Direct Debit" },
      estimatedMonthly: 131.51,
      estimatedAnnual: 1578.12,
      savingVsCurrent: -115.01,
      canSwitchTo: true,
    },
    {
      id: "eon-fixed-24m-v1",
      supplier: "E.ON Next",
      supplierLogo: "EON",
      tariffName: "Next Fixed 24m Exclusive v1",
      contractType: "Fixed",
      durationMonths: 24,
      electricity: { unitRatePence: 25.10, standingChargePence: 49.00, exitFee: 0, paymentMethod: "Monthly Direct Debit" },
      gas: { unitRatePence: 6.10, standingChargePence: 31.00, exitFee: 0, paymentMethod: "Monthly Direct Debit" },
      estimatedMonthly: 133.34,
      estimatedAnnual: 1600.08,
      savingVsCurrent: -136.97,
      canSwitchTo: true,
    },
    {
      id: "eon-fixed-12m-v2",
      supplier: "E.ON Next",
      supplierLogo: "EON",
      tariffName: "Next Fixed 12m Exclusive v2",
      contractType: "Fixed",
      durationMonths: 12,
      electricity: { unitRatePence: 25.10, standingChargePence: 49.00, exitFee: 0, paymentMethod: "Monthly Direct Debit" },
      gas: { unitRatePence: 6.10, standingChargePence: 31.00, exitFee: 0, paymentMethod: "Monthly Direct Debit" },
      estimatedMonthly: 133.34,
      estimatedAnnual: 1600.08,
      savingVsCurrent: -136.97,
      canSwitchTo: true,
    },
    {
      id: "eon-fixed-12m-v139",
      supplier: "E.ON Next",
      supplierLogo: "EON",
      tariffName: "Next Fixed 12m v139",
      contractType: "Fixed",
      durationMonths: 12,
      electricity: { unitRatePence: 25.50, standingChargePence: 49.50, exitFee: 0, paymentMethod: "Monthly Direct Debit" },
      gas: { unitRatePence: 6.20, standingChargePence: 31.50, exitFee: 0, paymentMethod: "Monthly Direct Debit" },
      estimatedMonthly: 142.87,
      estimatedAnnual: 1714.44,
      savingVsCurrent: -251.33,
      canSwitchTo: true,
    },
    {
      id: "eon-fixed-24m-v47",
      supplier: "E.ON Next",
      supplierLogo: "EON",
      tariffName: "Next Fixed 24m v47",
      contractType: "Fixed",
      durationMonths: 24,
      electricity: { unitRatePence: 25.50, standingChargePence: 49.50, exitFee: 0, paymentMethod: "Monthly Direct Debit" },
      gas: { unitRatePence: 6.20, standingChargePence: 31.50, exitFee: 0, paymentMethod: "Monthly Direct Debit" },
      estimatedMonthly: 142.87,
      estimatedAnnual: 1714.44,
      savingVsCurrent: -251.33,
      canSwitchTo: true,
    },
  ];
}

export async function getRecommendations(uprn: string): Promise<Recommendation[]> {
  await delay(400);
  return [
    {
      type: "heatpump",
      title: "Heatpump",
      icon: "🔥",
      annualSaving: 10.75,
      annualKwhReduction: 226.67,
      co2KgPerYear: 48.36,
      upfrontCost: 8000,
      governmentGrant: 7500,
      paybackYears: 46.5,
      assetLifeYears: 15,
    },
    {
      type: "solar",
      title: "Solar And Battery",
      icon: "☀️",
      annualSaving: 949.32,
      annualKwhReduction: 4778.94,
      co2KgPerYear: 17316.01,
      upfrontCost: 20356,
      governmentGrant: 0,
      paybackYears: 16,
      costReductionPct: 95.68,
      assetLifeYears: 25,
    },
    {
      type: "ev",
      title: "EV Tariff",
      icon: "⚡",
      annualSaving: 320,
      annualKwhReduction: 1200,
      co2KgPerYear: 890,
      upfrontCost: 0,
      governmentGrant: 0,
      paybackYears: 0,
      assetLifeYears: 0,
    },
    {
      type: "hh",
      title: "HH Tariff",
      icon: "📊",
      annualSaving: 180,
      annualKwhReduction: 0,
      co2KgPerYear: 0,
      upfrontCost: 0,
      governmentGrant: 0,
      paybackYears: 0,
      assetLifeYears: 0,
    },
  ];
}

export async function getHHProfile(uprn: string, annualKwh: number): Promise<HHDataPoint[]> {
  await delay(800);
  return generateMockHHData(annualKwh);
}

export function getHHTariffs(): HHTariff[] {
  const agileRates = generateAgileRates();
  const goRates = generateGoRates();
  const eonDriveRates = generateEonDriveRates();
  const flatRates = new Array(48).fill(24);

  return [
    {
      id: "flat-baseline",
      name: "Flat Rate (Current)",
      provider: "Current Supplier",
      ratesPence: flatRates,
      standardRatePence: 24,
      description: "Your current implied flat rate",
      bestFor: "Simple, predictable billing",
    },
    {
      id: "octopus-agile",
      name: "Octopus Agile",
      provider: "Octopus Energy",
      ratesPence: agileRates,
      description: "Variable 30-min rates following wholesale market",
      bestFor: "Flexible users who can shift load",
    },
    {
      id: "octopus-go",
      name: "Octopus Go",
      provider: "Octopus Energy",
      ratesPence: goRates,
      cheapSlots: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], // 00:30–05:30
      cheapRatePence: 7.5,
      standardRatePence: 24,
      description: "Cheap rate 00:30–05:30, standard rate otherwise",
      bestFor: "EV owners who charge overnight",
    },
    {
      id: "eon-drive",
      name: "E.ON Drive (EV)",
      provider: "E.ON Next",
      ratesPence: eonDriveRates,
      cheapSlots: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], // 00:00–07:00
      cheapRatePence: 9,
      standardRatePence: 28,
      description: "Cheap rate 00:00–07:00 for EV charging",
      bestFor: "EV overnight charging",
    },
  ];
}

// ── Helpers ───────────────────────────────────────────────────────────────────

function delay(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

function generateMockHHData(annualKwh: number): HHDataPoint[] {
  const points: HHDataPoint[] = [];
  const dailyKwh = annualKwh / 365;
  const baseDate = new Date("2024-01-01T00:00:00Z");

  // Typical domestic usage profile — 48 slot weights
  const slotWeights = [
    0.5, 0.4, 0.35, 0.3, 0.3, 0.35, 0.5, 0.8,  // 00:00–03:30
    1.2, 1.6, 1.4, 1.2, 1.0, 0.9, 0.85, 0.8,    // 04:00–07:30
    0.9, 1.0, 1.0, 0.95, 0.9, 0.85, 0.8, 0.8,   // 08:00–11:30
    0.9, 0.95, 0.9, 0.85, 0.8, 0.9, 1.1, 1.3,   // 12:00–15:30
    1.6, 1.9, 2.1, 2.0, 1.8, 1.6, 1.5, 1.4,     // 16:00–19:30
    1.2, 1.0, 0.9, 0.8, 0.75, 0.7, 0.6, 0.55,   // 20:00–23:30
  ];
  const weightSum = slotWeights.reduce((a, b) => a + b, 0);

  for (let day = 0; day < 365; day++) {
    const date = new Date(baseDate.getTime() + day * 86400000);
    const month = date.getUTCMonth();
    // Seasonal factor: more in winter, less in summer
    const seasonalFactor = 1 + 0.4 * Math.cos(((month - 0) / 12) * 2 * Math.PI);
    const isWeekend = date.getUTCDay() === 0 || date.getUTCDay() === 6;
    const weekendFactor = isWeekend ? 1.15 : 1.0;

    for (let slot = 0; slot < 48; slot++) {
      const slotKwh = (dailyKwh * seasonalFactor * weekendFactor * slotWeights[slot]) / weightSum;
      // Small deterministic jitter using slot and day
      const jitter = 1 + 0.15 * Math.sin(day * 0.17 + slot * 0.31);
      const ts = new Date(date.getTime() + slot * 30 * 60000);
      points.push({ timestamp: ts.toISOString(), kwh: Math.max(0, slotKwh * jitter) });
    }
  }
  return points;
}

function generateAgileRates(): number[] {
  // Mock Agile — varies around 20p with peaks during demand hours
  const base = [
    8, 7, 6, 5, 5, 6, 10, 18,
    28, 35, 30, 25, 20, 18, 16, 15,
    16, 18, 19, 20, 19, 18, 17, 16,
    18, 20, 19, 18, 17, 20, 25, 30,
    38, 45, 42, 38, 32, 28, 25, 22,
    20, 17, 15, 13, 11, 10, 9, 8,
  ];
  return base;
}

function generateGoRates(): number[] {
  return Array.from({ length: 48 }, (_, i) => {
    // slots 1–11 = 00:30–05:30 cheap
    return i >= 1 && i <= 11 ? 7.5 : 24;
  });
}

function generateEonDriveRates(): number[] {
  return Array.from({ length: 48 }, (_, i) => {
    // slots 0–13 = 00:00–06:30 cheap
    return i <= 13 ? 9 : 28;
  });
}
