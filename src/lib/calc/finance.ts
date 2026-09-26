export type EmiResult = {
  emi: number;
  totalInterest: number;
  totalPayment: number;
  principal: number;
  months: number;
  schedule: { period: number; principal: number; interest: number; balance: number }[];
};

export function calculateEmi(
  principal: number,
  annualRate: number,
  tenure: number,
  tenureUnit: "months" | "years",
): EmiResult {
  if (principal <= 0) throw new Error("Please enter a valid loan amount.");
  if (annualRate < 0) throw new Error("Interest rate cannot be negative.");
  if (tenure <= 0) throw new Error("Please enter a valid loan tenure.");
  const months = tenureUnit === "years" ? Math.round(tenure * 12) : Math.round(tenure);
  if (months < 1) throw new Error("Tenure must be at least 1 month.");
  if (months > 600) throw new Error("Please enter a tenure of 50 years or less.");

  const r = annualRate / 12 / 100;
  let emi: number;
  if (r === 0) emi = principal / months;
  else {
    const pow = Math.pow(1 + r, months);
    emi = (principal * r * pow) / (pow - 1);
  }

  const schedule: EmiResult["schedule"] = [];
  let balance = principal;
  let totalInterest = 0;
  for (let i = 1; i <= months; i++) {
    const interest = r === 0 ? 0 : balance * r;
    const prin = Math.min(emi - interest, balance);
    balance = Math.max(0, balance - prin);
    totalInterest += interest;
    if (i <= 24 || i === months || i % 12 === 0) {
      schedule.push({ period: i, principal: prin, interest, balance });
    }
  }
  const totalPayment = principal + totalInterest;
  return { emi, totalInterest, totalPayment, principal, months, schedule };
}

export type GstResult = {
  base: number;
  gst: number;
  cgst: number;
  sgst: number;
  total: number;
  rate: number;
  inclusive: boolean;
};

export function calculateGst(amount: number, rate: number, inclusive: boolean): GstResult {
  if (amount < 0) throw new Error("Please enter a valid amount.");
  if (rate < 0) throw new Error("GST percentage cannot be negative.");
  if (rate > 100) throw new Error("Please enter a GST rate of 100% or less.");
  let base: number;
  let gst: number;
  let total: number;
  if (inclusive) {
    gst = (amount * rate) / (100 + rate);
    total = amount;
    base = amount - gst;
  } else {
    base = amount;
    gst = (amount * rate) / 100;
    total = amount + gst;
  }
  return { base, gst, cgst: gst / 2, sgst: gst / 2, total, rate, inclusive };
}

export type DiscountResult = {
  original: number;
  firstDiscount: number;
  extraDiscount: number;
  totalSaved: number;
  finalPrice: number;
  percentSaved: number;
};

export function calculateDiscount(
  original: number,
  percent: number,
  extraPercent = 0,
): DiscountResult {
  if (original < 0) throw new Error("Please enter a valid original price.");
  if (percent < 0 || percent > 100) throw new Error("Discount percentage must be between 0 and 100.");
  if (extraPercent < 0 || extraPercent > 100) {
    throw new Error("Additional discount must be between 0 and 100.");
  }
  const first = original * (percent / 100);
  const afterFirst = original - first;
  const extra = afterFirst * (extraPercent / 100);
  const finalPrice = afterFirst - extra;
  const totalSaved = original - finalPrice;
  const percentSaved = original === 0 ? 0 : (totalSaved / original) * 100;
  return {
    original,
    firstDiscount: first,
    extraDiscount: extra,
    totalSaved,
    finalPrice,
    percentSaved,
  };
}

export type CompoundResult = {
  principal: number;
  finalAmount: number;
  interest: number;
  points: { year: number; amount: number }[];
};

export const COMPOUND_FREQ = {
  yearly: 1,
  "half-yearly": 2,
  quarterly: 4,
  monthly: 12,
  daily: 365,
} as const;

export type CompoundFreq = keyof typeof COMPOUND_FREQ;

export function calculateCompound(
  principal: number,
  rate: number,
  years: number,
  freq: CompoundFreq,
): CompoundResult {
  if (principal < 0) throw new Error("Please enter a valid principal.");
  if (rate < 0) throw new Error("Interest rate cannot be negative.");
  if (years < 0) throw new Error("Time cannot be negative.");
  if (years > 100) throw new Error("Please enter 100 years or less.");
  const n = COMPOUND_FREQ[freq];
  const r = rate / 100;
  const finalAmount = principal * Math.pow(1 + r / n, n * years);
  const points: { year: number; amount: number }[] = [];
  const steps = Math.max(1, Math.ceil(years));
  for (let y = 0; y <= steps; y++) {
    const t = Math.min(y, years);
    points.push({ year: t, amount: principal * Math.pow(1 + r / n, n * t) });
  }
  if (years !== Math.ceil(years)) {
    points[points.length - 1] = { year: years, amount: finalAmount };
  }
  return { principal, finalAmount, interest: finalAmount - principal, points };
}

export type SipResult = {
  monthly: number;
  months: number;
  invested: number;
  estimatedValue: number;
  estimatedReturns: number;
  points: { year: number; invested: number; value: number }[];
};

export function calculateSip(monthly: number, annualReturn: number, years: number): SipResult {
  if (monthly < 0) throw new Error("Please enter a valid monthly investment.");
  if (annualReturn < 0) throw new Error("Expected return cannot be negative.");
  if (years <= 0) throw new Error("Please enter a valid duration.");
  if (years > 50) throw new Error("Please enter 50 years or less.");
  const n = Math.round(years * 12);
  const i = annualReturn / 12 / 100;
  let estimatedValue: number;
  if (i === 0) estimatedValue = monthly * n;
  else estimatedValue = monthly * ((Math.pow(1 + i, n) - 1) / i) * (1 + i);
  const invested = monthly * n;
  const points: SipResult["points"] = [];
  for (let y = 0; y <= Math.ceil(years); y++) {
    const m = Math.min(n, y * 12);
    const inv = monthly * m;
    let val: number;
    if (i === 0) val = inv;
    else if (m === 0) val = 0;
    else val = monthly * ((Math.pow(1 + i, m) - 1) / i) * (1 + i);
    points.push({ year: y, invested: inv, value: val });
  }
  return {
    monthly,
    months: n,
    invested,
    estimatedValue,
    estimatedReturns: estimatedValue - invested,
    points,
  };
}

export type ProfitResult = {
  cost: number;
  selling: number;
  profit: number;
  markupPct: number;
  marginPct: number;
  isLoss: boolean;
};

export function calculateProfit(cost: number, selling: number): ProfitResult {
  if (cost < 0) throw new Error("Please enter a valid cost price.");
  if (selling < 0) throw new Error("Please enter a valid selling price.");
  const profit = selling - cost;
  if (cost === 0 && profit !== 0) {
    throw new Error("Markup cannot be calculated when cost price is 0.");
  }
  if (selling === 0 && profit !== 0) {
    throw new Error("Profit margin cannot be calculated when selling price is 0.");
  }
  const markupPct = cost === 0 ? 0 : (profit / cost) * 100;
  const marginPct = selling === 0 ? 0 : (profit / selling) * 100;
  return { cost, selling, profit, markupPct, marginPct, isLoss: profit < 0 };
}

export type TaxMode = "none" | "custom" | "india-new-2025";

export type SalaryInput = {
  annualCtc: number;
  basic: number;
  allowances: number;
  otherDeductions: number;
  pfPercentOfBasic: number;
  taxMode: TaxMode;
  customTaxPercent: number;
};

export type SalaryResult = {
  annualCtc: number;
  annualGross: number;
  monthlyGross: number;
  annualPf: number;
  annualOtherDed: number;
  annualTax: number;
  annualTakeHome: number;
  monthlyTakeHome: number;
  monthlyDeductions: number;
  assumptions: string[];
};

function indiaNewRegimeTax2025(taxable: number): number {
  const slabs: [number, number][] = [
    [400000, 0],
    [800000, 0.05],
    [1200000, 0.1],
    [1600000, 0.15],
    [2000000, 0.2],
    [2400000, 0.25],
    [Infinity, 0.3],
  ];
  let tax = 0;
  let prev = 0;
  for (const [limit, rate] of slabs) {
    if (taxable <= prev) break;
    const slice = Math.min(taxable, limit) - prev;
    tax += slice * rate;
    prev = limit;
  }
  if (taxable <= 1200000) return 0;
  return tax;
}

export function calculateSalary(input: SalaryInput): SalaryResult {
  const { annualCtc, basic, allowances, otherDeductions, pfPercentOfBasic, taxMode, customTaxPercent } =
    input;
  if (annualCtc < 0) throw new Error("Please enter a valid annual CTC.");
  if (basic < 0) throw new Error("Please enter a valid basic salary.");
  if (allowances < 0) throw new Error("Allowances cannot be negative.");
  if (otherDeductions < 0) throw new Error("Deductions cannot be negative.");
  if (pfPercentOfBasic < 0 || pfPercentOfBasic > 100) {
    throw new Error("PF percentage must be between 0 and 100.");
  }
  const annualGross = basic + allowances;
  const annualPf = basic * (pfPercentOfBasic / 100);
  let annualTax = 0;
  const assumptions: string[] = [
    "Monthly figures are annual amounts divided by 12.",
    "This is a planning estimate, not an exact payroll calculation.",
  ];
  if (taxMode === "custom") {
    if (customTaxPercent < 0 || customTaxPercent > 100) {
      throw new Error("Custom tax percentage must be between 0 and 100.");
    }
    annualTax = annualGross * (customTaxPercent / 100);
    assumptions.push(`Tax estimated as ${customTaxPercent}% of annual gross.`);
  } else if (taxMode === "india-new-2025") {
    const standardDeduction = 75000;
    const taxable = Math.max(0, annualGross - standardDeduction);
    annualTax = indiaNewRegimeTax2025(taxable);
    assumptions.push(
      "India new-regime FY 2025–26 simplified estimate: standard deduction ₹75,000, rebate to ₹0 tax if taxable income ≤ ₹12 lakh, slabs as commonly published after Budget 2025.",
    );
    assumptions.push("Cess, surcharge, exemptions and employer-specific rules are not applied.");
  } else {
    assumptions.push("No income tax applied.");
  }
  const annualTakeHome = annualCtc - annualPf - otherDeductions - annualTax;
  const monthlyGross = annualGross / 12;
  const monthlyDeductions = (annualPf + otherDeductions + annualTax) / 12;
  const monthlyTakeHome = annualTakeHome / 12;
  return {
    annualCtc,
    annualGross,
    monthlyGross,
    annualPf,
    annualOtherDed: otherDeductions,
    annualTax,
    annualTakeHome,
    monthlyTakeHome,
    monthlyDeductions,
    assumptions,
  };
}
