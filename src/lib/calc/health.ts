export type BmiCategory = {
  label: string;
  hint: string;
};

export function bmiCategory(bmi: number): BmiCategory {
  if (bmi < 18.5) return { label: "Underweight", hint: "BMI is below 18.5" };
  if (bmi < 25) return { label: "Normal weight", hint: "BMI is between 18.5 and 24.9" };
  if (bmi < 30) return { label: "Overweight", hint: "BMI is between 25.0 and 29.9" };
  return { label: "Obesity", hint: "BMI is 30.0 or above" };
}

export type BmiResult = {
  bmi: number;
  category: BmiCategory;
  heightM: number;
  weightKg: number;
};

export function calculateBmiMetric(cm: number, kg: number): BmiResult {
  if (cm <= 0) throw new Error("Please enter a valid height.");
  if (kg <= 0) throw new Error("Please enter a valid weight.");
  if (cm < 50 || cm > 300) throw new Error("Please enter height between 50 cm and 300 cm.");
  if (kg < 2 || kg > 500) throw new Error("Please enter a realistic weight in kilograms.");
  const heightM = cm / 100;
  const bmi = kg / (heightM * heightM);
  return { bmi, category: bmiCategory(bmi), heightM, weightKg: kg };
}

export function calculateBmiImperial(feet: number, inches: number, pounds: number): BmiResult {
  if (pounds <= 0) throw new Error("Please enter a valid weight.");
  if (feet < 0 || inches < 0) throw new Error("Height cannot be negative.");
  const totalIn = feet * 12 + inches;
  if (totalIn < 20 || totalIn > 108) throw new Error("Please enter a realistic height.");
  if (pounds < 4 || pounds > 1100) throw new Error("Please enter a realistic weight in pounds.");
  const bmi = (703 * pounds) / (totalIn * totalIn);
  const heightM = totalIn * 0.0254;
  const weightKg = pounds * 0.45359237;
  return { bmi, category: bmiCategory(bmi), heightM, weightKg };
}
