import type { LucideIcon } from "lucide-react";
import {
  Activity,
  BookOpen,
  Calculator,
  CalendarPlus,
  CalendarRange,
  ClipboardCheck,
  Clock,
  FileStack,
  Fuel,
  GraduationCap,
  Landmark,
  Percent,
  PiggyBank,
  Receipt,
  Ruler,
  Square,
  Tag,
  TrendingUp,
  Type,
  Cake,
  CircleDollarSign,
  Wallet,
} from "lucide-react";

export type CategoryId = "calculators" | "daily" | "text" | "file" | "developer";

export type Tool = {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: CategoryId;
  icon: LucideIcon;
  keywords: string[];
  route: string;
  howTo: string[];
  formula: string;
  example: string;
  important: string[];
  related: string[];
  popular?: boolean;
};

export const CATEGORIES: {
  id: CategoryId;
  name: string;
  path: string;
  description: string;
  short: string;
}[] = [
  {
    id: "calculators",
    name: "Calculators",
    path: "/calculators",
    short: "Money, school, health and everyday numbers.",
    description:
      "Financial, educational, health, everyday and business calculators.",
  },
  {
    id: "daily",
    name: "Daily Tools",
    path: "/daily-tools",
    short: "Dates, time and general utilities.",
    description: "Date, time and general utility tools for planning and everyday life.",
  },
  {
    id: "text",
    name: "Text Tools",
    path: "/text-tools",
    short: "Count, inspect and clean up writing.",
    description: "Word counting and text analysis tools that run in your browser.",
  },
  {
    id: "file",
    name: "File Tools",
    path: "/file-tools",
    short: "Inspect files without uploading them.",
    description: "File size and file-related utilities processed locally on your device.",
  },
  {
    id: "developer",
    name: "Developer Tools",
    path: "/developer-tools",
    short: "Precise math for technical work.",
    description: "Developer utilities including a full scientific calculator.",
  },
];

export const TOOLS: Tool[] = [
  {
    id: "percentage",
    name: "Percentage Calculator",
    slug: "percentage",
    description: "Find a percentage of a number, compare two numbers, or calculate increase and decrease.",
    category: "calculators",
    icon: Percent,
    keywords: ["percentage", "percent", "%", "increase", "decrease", "ratio"],
    route: "/calculators/percentage",
    popular: true,
    howTo: [
      "Choose what you want to calculate: a percentage of a number, one number as a percent of another, or a percentage change.",
      "Enter the values in the fields.",
      "Press Calculate to see the result.",
      "Use Reset to start over.",
    ],
    formula:
      "X% of Y = (X ÷ 100) × Y. “A is what percent of B” = (A ÷ B) × 100. Percentage change = ((new − old) ÷ old) × 100.",
    example: "20% of 500 is 100. 50 is 25% of 200. Going from 100 to 120 is a 20% increase.",
    important: [
      "Dividing by zero is not allowed — the original or total value must not be 0 when finding a percentage of it.",
      "Results are rounded to a practical number of decimal places.",
    ],
    related: ["discount", "marks-percentage", "profit-margin", "gst", "attendance"],
  },
  {
    id: "age",
    name: "Age Calculator",
    slug: "age",
    description: "Calculate exact age in years, months and days from a date of birth, including the next birthday.",
    category: "calculators",
    icon: Cake,
    keywords: ["age", "birthday", "dob", "years", "date of birth"],
    route: "/calculators/age",
    popular: true,
    howTo: [
      "Enter the date of birth.",
      "Optionally change the “as of” date (defaults to today).",
      "Press Calculate.",
      "Read years, months, days, total days lived, and the next birthday.",
    ],
    formula:
      "Age is counted using the calendar: full years first, then remaining months, then remaining days. Leap years are included automatically.",
    example: "Born 15 March 2000, as of 15 March 2026, is exactly 26 years.",
    important: [
      "The date of birth cannot be after the “as of” date.",
      "This is a calendar age, not a medical or legal determination.",
    ],
    related: ["date-difference", "date-add-subtract", "time-duration"],
  },
  {
    id: "unit-converter",
    name: "Unit Converter",
    slug: "unit-converter",
    description: "Convert length, weight, temperature, area, volume, time and digital data units.",
    category: "calculators",
    icon: Ruler,
    keywords: ["unit", "convert", "length", "weight", "temperature", "km", "mile", "kg", "celsius"],
    route: "/calculators/unit-converter",
    popular: true,
    howTo: [
      "Pick a measurement type (length, weight, temperature, and so on).",
      "Enter a value and choose the from and to units.",
      "Press Calculate, or change units to convert immediately after a value is entered.",
      "Use Reset to clear the fields.",
    ],
    formula:
      "Most units convert through a standard base unit (for example metres, grams, litres). Temperature uses the Celsius–Fahrenheit–Kelvin formulas. Digital data uses 1 KB = 1,024 bytes.",
    example: "5 kilometres = 3.107 miles. 25°C = 77°F. 1 GB = 1,024 MB.",
    important: [
      "Data units use binary (1024) steps, which is how computers usually report file size.",
      "Gallon means the US liquid gallon.",
      "Ton means the metric tonne (1,000 kg).",
    ],
    related: ["area", "fuel-cost", "file-size"],
  },
  {
    id: "date-difference",
    name: "Date Difference Calculator",
    slug: "date-difference",
    description: "Find the number of days, weeks, months and years between two dates.",
    category: "daily",
    icon: CalendarRange,
    keywords: ["date", "difference", "days between", "duration", "calendar"],
    route: "/calculators/date-difference",
    howTo: [
      "Enter a start date and an end date.",
      "Press Calculate.",
      "Read the calendar span (years, months, days) and the total number of days.",
    ],
    formula:
      "The total day count is the number of midnights between the two dates. Years, months and days are the calendar breakdown of that span.",
    example: "1 January 2026 to 1 February 2026 is 31 days, or 1 month.",
    important: [
      "The end date can be before the start date — the result is shown as a negative span.",
      "Time of day is not included; this is a date-only calculation.",
    ],
    related: ["date-add-subtract", "age", "time-duration"],
  },
  {
    id: "date-add-subtract",
    name: "Date Add/Subtract Calculator",
    slug: "date-add-subtract",
    description: "Add or subtract days, weeks, months or years from a starting date.",
    category: "daily",
    icon: CalendarPlus,
    keywords: ["date", "add", "subtract", "deadline", "future date", "past date"],
    route: "/calculators/date-add-subtract",
    howTo: [
      "Enter a starting date.",
      "Choose Add or Subtract, enter a number, and pick a unit (days, weeks, months, years).",
      "Press Calculate to get the resulting date.",
    ],
    formula:
      "Days and weeks move by exact 24-hour calendar days. Months and years use calendar months, so 31 January plus one month becomes 28 or 29 February.",
    example: "15 January 2026 plus 2 weeks is 29 January 2026.",
    important: [
      "Month-end and leap-year dates are handled by the calendar, not by assuming 30-day months.",
    ],
    related: ["date-difference", "age", "time-duration"],
  },
  {
    id: "discount",
    name: "Discount Calculator",
    slug: "discount",
    description: "Work out the discount amount, final price and how much you save.",
    category: "calculators",
    icon: Tag,
    keywords: ["discount", "sale", "off", "price", "coupon", "offer"],
    route: "/calculators/discount",
    popular: true,
    howTo: [
      "Enter the original price and the discount percentage.",
      "Optionally add a second extra discount.",
      "Press Calculate to see the amount saved and the final price.",
    ],
    formula:
      "Discount amount = original × (discount ÷ 100). Final price = original − discount. An extra discount is applied to the already-reduced price, not added to the first percentage.",
    example: "A ₹1,000 item at 20% off costs ₹800 (you save ₹200). An extra 10% off then brings it to ₹720.",
    important: [
      "Stacked discounts are applied one after another, which is less than adding the two percentages together.",
      "This is a price estimate and does not include tax unless you add it yourself.",
    ],
    related: ["percentage", "gst", "profit-margin"],
  },
  {
    id: "emi",
    name: "EMI Calculator",
    slug: "emi",
    description: "Estimate monthly loan instalments, total interest and overall repayment.",
    category: "calculators",
    icon: Landmark,
    keywords: ["emi", "loan", "home loan", "instalment", "installment", "interest", "mortgage"],
    route: "/calculators/emi",
    popular: true,
    howTo: [
      "Enter the loan amount, annual interest rate, and tenure.",
      "Choose whether tenure is in months or years.",
      "Press Calculate to see monthly EMI, total interest and total payment.",
    ],
    formula:
      "EMI = P × r × (1 + r)ⁿ ÷ ((1 + r)ⁿ − 1), where P is principal, r is the monthly interest rate, and n is the number of months. If the rate is 0%, EMI is simply P ÷ n.",
    example: "A ₹5,00,000 loan at 10% yearly for 5 years has a monthly EMI of about ₹10,624.",
    important: [
      "This is an estimate. Lenders may add processing fees, insurance or a different compounding method.",
      "This is not financial advice. Verify important loans with your bank.",
    ],
    related: ["compound-interest", "sip", "salary", "profit-margin"],
  },
  {
    id: "gst",
    name: "GST Calculator",
    slug: "gst",
    description: "Add or remove Indian GST and split the tax into CGST and SGST.",
    category: "calculators",
    icon: Receipt,
    keywords: ["gst", "tax", "cgst", "sgst", "igst", "india", "invoice"],
    route: "/calculators/gst",
    popular: true,
    howTo: [
      "Enter the amount and choose a GST rate (or type a custom rate).",
      "Choose whether the amount already includes GST or is exclusive of GST.",
      "Press Calculate to see GST, CGST, SGST and the total.",
    ],
    formula:
      "Exclusive: GST = amount × rate ÷ 100, total = amount + GST. Inclusive: GST = amount × rate ÷ (100 + rate), base = amount − GST. CGST and SGST are each half of GST for intra-state supply.",
    example: "₹1,000 exclusive at 18% GST: GST = ₹180, total = ₹1,180 (CGST ₹90 + SGST ₹90).",
    important: [
      "The GST rate depends on the specific goods or services and on your circumstances. This tool does not decide which rate applies.",
      "IGST (inter-state) is typically the full GST amount rather than a CGST/SGST split. This calculator shows the common intra-state split.",
      "This is not tax advice.",
    ],
    related: ["discount", "percentage", "profit-margin", "salary"],
  },
  {
    id: "bmi",
    name: "BMI Calculator",
    slug: "bmi",
    description: "Estimate Body Mass Index from height and weight using metric or imperial units.",
    category: "calculators",
    icon: Activity,
    keywords: ["bmi", "body mass", "weight", "health", "fitness"],
    route: "/calculators/bmi",
    popular: true,
    howTo: [
      "Choose metric (cm, kg) or imperial (ft/in, lb).",
      "Enter height and weight.",
      "Press Calculate to see BMI and the standard category.",
    ],
    formula:
      "Metric BMI = weight (kg) ÷ height (m)². Imperial BMI = 703 × weight (lb) ÷ height (in)².",
    example: "A person who is 170 cm and 65 kg has a BMI of about 22.5, which is in the typical “normal weight” range.",
    important: [
      "This calculator provides an estimate for informational purposes and is not a medical diagnosis.",
      "BMI does not account for muscle mass, age, sex or ethnicity. Do not treat the result as medical advice.",
    ],
    related: ["age", "unit-converter"],
  },
  {
    id: "attendance",
    name: "Attendance Calculator",
    slug: "attendance",
    description: "Find attendance percentage and how many more classes you need to hit a target.",
    category: "calculators",
    icon: ClipboardCheck,
    keywords: ["attendance", "classes", "student", "college", "school", "bunk", "75%"],
    route: "/calculators/attendance",
    popular: true,
    howTo: [
      "Enter total classes and classes attended.",
      "Press Calculate to see the current percentage and classes missed.",
      "Enter a target percentage to find how many consecutive classes you still need to attend.",
    ],
    formula:
      "Attendance % = (attended ÷ total) × 100. Classes needed for target t: x = (t × total − 100 × attended) ÷ (100 − t), rounded up.",
    example: "If you attended 72 of 100 classes (72%) and need 75%, you must attend the next 12 classes in a row.",
    important: [
      "If classes have already been missed, 100% attendance may be impossible.",
      "Institutions count attendance in different ways. Confirm with your college or school.",
    ],
    related: ["percentage", "cgpa", "marks-percentage"],
  },
  {
    id: "cgpa",
    name: "CGPA Calculator",
    slug: "cgpa",
    description: "Calculate CGPA from semester SGPA values using a simple average or credit-weighted method.",
    category: "calculators",
    icon: GraduationCap,
    keywords: ["cgpa", "sgpa", "gpa", "student", "semester", "credits", "university", "college"],
    route: "/calculators/cgpa",
    popular: true,
    howTo: [
      "Add a row for each semester with a name, SGPA and (optionally) credits.",
      "Choose simple average or credit-weighted CGPA.",
      "Press Calculate.",
    ],
    formula:
      "Simple average = (sum of SGPA) ÷ (number of semesters). Credit-weighted CGPA = (sum of SGPA × credits) ÷ (sum of credits).",
    example: "SGPA 8.0 (22 credits) and 9.0 (24 credits) → weighted CGPA = (8×22 + 9×24) ÷ 46 ≈ 8.52.",
    important: [
      "Universities do not all use the same CGPA formula or scale. Check your institution’s rules.",
      "This tool does not convert CGPA to a percentage unless your university publishes its own conversion.",
    ],
    related: ["marks-percentage", "attendance", "percentage"],
  },
  {
    id: "marks-percentage",
    name: "Marks Percentage Calculator",
    slug: "marks-percentage",
    description: "Add up subject marks and convert them to an overall percentage.",
    category: "calculators",
    icon: BookOpen,
    keywords: ["marks", "percentage", "student", "exam", "subjects", "score", "result"],
    route: "/calculators/marks-percentage",
    howTo: [
      "Add each subject with marks obtained and maximum marks.",
      "Press Calculate to see totals, overall percentage and subject-wise percentages.",
    ],
    formula: "Percentage = (total marks obtained ÷ total maximum marks) × 100.",
    example: "80/100, 70/100 and 90/100 → 240/300 = 80%.",
    important: [
      "Maximum marks must be greater than zero.",
      "Grading scales differ by board and university.",
    ],
    related: ["percentage", "cgpa", "attendance"],
  },
  {
    id: "scientific",
    name: "Scientific Calculator",
    slug: "scientific",
    description: "A full scientific calculator with trigonometry, logs, powers, factorial and history.",
    category: "developer",
    icon: Calculator,
    keywords: ["scientific", "calculator", "math", "sin", "log", "student", "trig", "developer"],
    route: "/calculators/scientific",
    howTo: [
      "Tap the keys or use your keyboard to enter an expression.",
      "Use Deg/Rad to switch trigonometric mode.",
      "Press = to evaluate. C clears everything; ⌫ deletes the last character.",
      "Previous results appear in History and can be reused.",
    ],
    formula:
      "Expressions are parsed with a safe math parser (not eval). Standard operator precedence applies: parentheses, functions, powers, multiply/divide, add/subtract.",
    example: "sin(30) in degree mode = 0.5. 2^10 = 1,024. 5! = 120.",
    important: [
      "Invalid expressions show a friendly error instead of crashing.",
      "Factorial is defined only for non-negative integers up to 170.",
    ],
    related: ["percentage", "area", "unit-converter"],
  },
  {
    id: "fuel-cost",
    name: "Fuel Cost Calculator",
    slug: "fuel-cost",
    description: "Estimate fuel needed and trip cost from distance, mileage and fuel price.",
    category: "calculators",
    icon: Fuel,
    keywords: ["fuel", "petrol", "diesel", "mileage", "trip", "kmpl", "mpg", "gas"],
    route: "/calculators/fuel-cost",
    howTo: [
      "Enter the trip distance, your vehicle’s fuel efficiency, and the fuel price.",
      "Choose km/l or mpg (and matching distance units).",
      "Press Calculate to see fuel required, total cost and cost per kilometre.",
    ],
    formula:
      "Fuel required = distance ÷ efficiency (when efficiency is distance per unit of fuel). Total cost = fuel required × price. Cost per km = total cost ÷ distance.",
    example: "A 300 km trip at 15 km/l with fuel at ₹100/l uses 20 litres and costs ₹2,000 (₹6.67 per km).",
    important: [
      "Fuel prices change often — enter the price you actually pay. This tool does not assume a current market rate.",
      "Real consumption varies with traffic, load, tyre pressure and driving style.",
    ],
    related: ["unit-converter", "time-duration", "percentage"],
  },
  {
    id: "time-duration",
    name: "Time Duration Calculator",
    slug: "time-duration",
    description: "Find the duration between two times, including shifts that cross midnight.",
    category: "daily",
    icon: Clock,
    keywords: ["time", "duration", "hours", "shift", "elapsed", "midnight"],
    route: "/calculators/time-duration",
    howTo: [
      "Enter a start time and an end time.",
      "Choose 12-hour or 24-hour format.",
      "Press Calculate. If the end is earlier than the start, the span is assumed to cross midnight.",
    ],
    formula: "Duration in seconds = end-of-day clock seconds minus start, plus 24 hours if the result would be negative.",
    example: "11:00 PM to 2:00 AM is 3 hours.",
    important: [
      "This calculates a single span of at most 24 hours. For multi-day spans use the Date Difference calculator.",
    ],
    related: ["date-difference", "date-add-subtract", "age"],
  },
  {
    id: "compound-interest",
    name: "Compound Interest Calculator",
    slug: "compound-interest",
    description: "See how a lump sum grows with yearly, quarterly, monthly or daily compounding.",
    category: "calculators",
    icon: TrendingUp,
    keywords: ["compound", "interest", "fd", "deposit", "investment", "growth"],
    route: "/calculators/compound-interest",
    howTo: [
      "Enter principal, annual interest rate and time in years.",
      "Choose how often interest is compounded.",
      "Press Calculate to see the final amount and interest earned.",
    ],
    formula: "A = P (1 + r/n)^(n t), where r is the annual rate as a decimal, n is compounds per year, and t is years.",
    example: "₹10,000 at 8% compounded quarterly for 5 years grows to about ₹14,859.",
    important: [
      "Actual bank products may use a different day-count or payout schedule.",
      "This is not financial advice.",
    ],
    related: ["sip", "emi", "profit-margin"],
  },
  {
    id: "sip",
    name: "SIP Calculator",
    slug: "sip",
    description: "Estimate the future value of a monthly systematic investment plan.",
    category: "calculators",
    icon: PiggyBank,
    keywords: ["sip", "mutual fund", "investment", "monthly", "returns", "wealth"],
    route: "/calculators/sip",
    howTo: [
      "Enter the monthly investment, expected annual return, and duration in years.",
      "Press Calculate to see total invested, estimated returns and estimated final value.",
    ],
    formula:
      "Future value = P × [((1 + i)^n − 1) / i] × (1 + i), where P is the monthly amount, i is the monthly rate, and n is the number of months. Returns are estimates.",
    example: "₹5,000 each month for 10 years at 12% expected annual return grows to about ₹11.6 lakh.",
    important: [
      "Returns are estimated. Actual investment returns can vary and may be negative.",
      "This is not financial advice and is not an offer to buy any product.",
    ],
    related: ["compound-interest", "emi", "salary"],
  },
  {
    id: "salary",
    name: "Salary Calculator",
    slug: "salary",
    description: "Break an annual CTC into monthly estimates with visible allowances and deductions.",
    category: "calculators",
    icon: Wallet,
    keywords: ["salary", "ctc", "take home", "payroll", "income", "in-hand"],
    route: "/calculators/salary",
    howTo: [
      "Enter annual CTC, basic salary (or a basic percentage), allowances and deductions.",
      "Optionally apply a simplified tax preset or a custom tax percentage.",
      "Press Calculate to see monthly and annual estimates.",
    ],
    formula:
      "Monthly gross ≈ annual gross ÷ 12. Take-home ≈ gross − deductions − estimated tax. Assumptions are listed next to the result.",
    example: "A ₹12,00,000 CTC with 40% basic and 12% PF on basic has a lower take-home than CTC ÷ 12.",
    important: [
      "This is a planning estimate, not an exact payroll calculation.",
      "Tax rules change by year and jurisdiction. Choose a preset or a custom rate instead of assuming one hidden system.",
      "This is not financial or tax advice.",
    ],
    related: ["emi", "sip", "percentage", "gst"],
  },
  {
    id: "profit-margin",
    name: "Profit Margin Calculator",
    slug: "profit-margin",
    description: "Calculate profit, markup and profit margin from cost and selling price.",
    category: "calculators",
    icon: CircleDollarSign,
    keywords: ["profit", "margin", "markup", "cost", "selling price", "business"],
    route: "/calculators/profit-margin",
    howTo: [
      "Enter the cost price and the selling price.",
      "Press Calculate to see profit, profit percentage (markup) and profit margin.",
    ],
    formula:
      "Profit = selling price − cost. Markup % = (profit ÷ cost) × 100. Profit margin % = (profit ÷ selling price) × 100. Markup is based on cost; margin is based on selling price.",
    example: "Cost ₹80, sell at ₹100: profit ₹20, markup 25%, margin 20%.",
    important: [
      "Markup and margin are not the same number. Using the wrong one can under- or over-price a product.",
    ],
    related: ["discount", "percentage", "gst"],
  },
  {
    id: "area",
    name: "Area Calculator",
    slug: "area",
    description: "Find the area and perimeter of a square, rectangle, triangle or circle.",
    category: "calculators",
    icon: Square,
    keywords: ["area", "perimeter", "square", "rectangle", "triangle", "circle", "geometry"],
    route: "/calculators/area",
    howTo: [
      "Select a shape.",
      "Enter the required dimensions. Units apply to those lengths.",
      "Press Calculate to see area and, where it applies, perimeter.",
    ],
    formula:
      "Square: side². Rectangle: length × width. Triangle: (base × height) ÷ 2. Circle: π × radius². Perimeters use the matching standard formulas.",
    example: "A 4 m by 6 m rectangle has area 24 m² and perimeter 20 m.",
    important: [
      "Enter all lengths in the same unit.",
      "Construction and land measurements should be verified independently.",
    ],
    related: ["unit-converter", "scientific"],
  },
  {
    id: "word-counter",
    name: "Word Counter",
    slug: "word-counter",
    description: "Count words, characters, sentences, paragraphs and estimated reading time.",
    category: "text",
    icon: Type,
    keywords: ["word", "count", "characters", "text", "reading time", "essay", "writing"],
    route: "/tools/word-counter",
    popular: true,
    howTo: [
      "Paste or type text into the box.",
      "Counts update immediately.",
      "Copy the text or clear it when you are done.",
    ],
    formula:
      "Words are groups of characters separated by whitespace. Sentences end with ., ! or ?. Reading time assumes about 200 words per minute.",
    example: "The sentence “Hello world.” is 2 words, 12 characters, 11 characters without spaces.",
    important: [
      "Text is processed locally in your browser and is not uploaded by ToolBox.",
    ],
    related: ["percentage", "marks-percentage"],
  },
  {
    id: "file-size",
    name: "File Size Calculator",
    slug: "file-size-calculator",
    description: "See the size of one or more files in bytes, KB, MB and GB without uploading them.",
    category: "file",
    icon: FileStack,
    keywords: ["file", "size", "bytes", "mb", "upload", "disk", "folder"],
    route: "/tools/file-size-calculator",
    howTo: [
      "Select files or drag them onto the drop zone.",
      "Each file’s name, type and size is listed, along with the combined total.",
      "Remove files or reset to start over.",
    ],
    formula: "Sizes use binary units: 1 KB = 1,024 bytes, 1 MB = 1,024 KB, 1 GB = 1,024 MB.",
    example: "A 2,097,152-byte file is 2 MB.",
    important: [
      "Your files are processed locally in your browser and are not uploaded by ToolBox.",
      "Only the file name, type and size are read — file contents are not inspected.",
    ],
    related: ["unit-converter"],
  },
];

const byId = new Map(TOOLS.map((t) => [t.id, t]));
const byRoute = new Map(TOOLS.map((t) => [t.route, t]));

export function getTool(id: string): Tool | undefined {
  return byId.get(id);
}

export function getToolByRoute(route: string): Tool | undefined {
  return byRoute.get(route);
}

export function toolsByCategory(category: CategoryId): Tool[] {
  if (category === "calculators") {
    return TOOLS.filter((t) => t.category === "calculators" || t.category === "developer");
  }
  return TOOLS.filter((t) => t.category === category);
}

export function popularTools(): Tool[] {
  return TOOLS.filter((t) => t.popular);
}

export function relatedTools(tool: Tool, limit = 4): Tool[] {
  const found: Tool[] = [];
  for (const id of tool.related) {
    const t = byId.get(id);
    if (t) found.push(t);
    if (found.length >= limit) return found;
  }
  for (const t of TOOLS) {
    if (t.id === tool.id) continue;
    if (t.category === tool.category && !found.includes(t)) found.push(t);
    if (found.length >= limit) break;
  }
  return found;
}

export function searchTools(query: string): Tool[] {
  const q = query.trim().toLowerCase();
  if (!q) return TOOLS;
  const terms = q.split(/\s+/).filter(Boolean);

  function score(tool: Tool): number {
    const name = tool.name.toLowerCase();
    const desc = tool.description.toLowerCase();
    const cat =
      CATEGORIES.find((c) => c.id === tool.category)?.name.toLowerCase() ?? tool.category;
    const keys = tool.keywords.map((k) => k.toLowerCase());
    let s = 0;
    for (const term of terms) {
      if (name === term) s += 100;
      else if (name.startsWith(term)) s += 80;
      else if (name.includes(term)) s += 50;
      if (keys.some((k) => k === term || k.includes(term) || term.includes(k))) s += 40;
      if (cat.includes(term)) s += 20;
      if (desc.includes(term)) s += 10;
    }
    return s;
  }

  return TOOLS.map((t) => ({ t, s: score(t) }))
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s)
    .map((x) => x.t);
}

export function getCategory(id: CategoryId) {
  return CATEGORIES.find((c) => c.id === id);
}
