export type AttendanceResult = {
  percentage: number;
  missed: number;
  attended: number;
  total: number;
  needed: number | null;
  alreadyMet: boolean;
  impossible: boolean;
  message: string;
};

export function calculateAttendance(
  total: number,
  attended: number,
  target?: number,
): AttendanceResult {
  if (!Number.isFinite(total) || total <= 0 || !Number.isInteger(total)) {
    throw new Error("Please enter a valid total number of classes.");
  }
  if (!Number.isFinite(attended) || attended < 0 || !Number.isInteger(attended)) {
    throw new Error("Please enter a valid number of classes attended.");
  }
  if (attended > total) throw new Error("Classes attended cannot be more than total classes.");
  const missed = total - attended;
  const percentage = (attended / total) * 100;
  let needed: number | null = null;
  let alreadyMet = false;
  let impossible = false;
  let message = "";

  if (target !== undefined && target !== null && Number.isFinite(target)) {
    if (target < 0 || target > 100) throw new Error("Target percentage must be between 0 and 100.");
    if (percentage >= target) {
      alreadyMet = true;
      needed = 0;
      message = `You already meet the ${target}% target.`;
    } else if (target === 100) {
      if (missed > 0) {
        impossible = true;
        needed = null;
        message = "You cannot reach 100% because classes have already been missed.";
      } else {
        alreadyMet = true;
        needed = 0;
        message = "You already have 100% attendance.";
      }
    } else {
      const x = (target * total - 100 * attended) / (100 - target);
      needed = Math.max(0, Math.ceil(x - 1e-10));
      message = `Attend the next ${needed} class${needed === 1 ? "" : "es"} in a row to reach ${target}%.`;
    }
  }

  return { percentage, missed, attended, total, needed, alreadyMet, impossible, message };
}

export type Semester = { name: string; sgpa: number; credits: number };

export type CgpaResult = {
  cgpa: number;
  method: "simple" | "weighted";
  semesters: number;
  totalCredits: number;
};

export function calculateCgpa(rows: Semester[], method: "simple" | "weighted"): CgpaResult {
  const valid = rows.filter((r) => Number.isFinite(r.sgpa));
  if (valid.length === 0) throw new Error("Please enter at least one SGPA.");
  for (const r of valid) {
    if (r.sgpa < 0 || r.sgpa > 10) throw new Error("SGPA should be between 0 and 10.");
  }
  if (method === "simple") {
    const cgpa = valid.reduce((s, r) => s + r.sgpa, 0) / valid.length;
    return { cgpa, method, semesters: valid.length, totalCredits: valid.reduce((s, r) => s + (r.credits || 0), 0) };
  }
  const withCredits = valid.filter((r) => Number.isFinite(r.credits) && r.credits > 0);
  if (withCredits.length === 0) throw new Error("Please enter credits for each semester to use the weighted method.");
  const totalCredits = withCredits.reduce((s, r) => s + r.credits, 0);
  const cgpa = withCredits.reduce((s, r) => s + r.sgpa * r.credits, 0) / totalCredits;
  return { cgpa, method, semesters: withCredits.length, totalCredits };
}

export type SubjectMarks = { name: string; obtained: number; maximum: number };

export type MarksResult = {
  totalObtained: number;
  totalMax: number;
  percentage: number;
  subjects: { name: string; obtained: number; maximum: number; percentage: number }[];
};

export function calculateMarks(subjects: SubjectMarks[]): MarksResult {
  const valid = subjects.filter(
    (s) => Number.isFinite(s.obtained) && Number.isFinite(s.maximum),
  );
  if (valid.length === 0) throw new Error("Please enter marks for at least one subject.");
  const rows = valid.map((s, i) => {
    if (s.maximum <= 0) throw new Error(`Maximum marks must be greater than 0 (${s.name || `subject ${i + 1}`}).`);
    if (s.obtained < 0) throw new Error("Marks obtained cannot be negative.");
    if (s.obtained > s.maximum) {
      throw new Error(`Marks obtained cannot exceed maximum (${s.name || `subject ${i + 1}`}).`);
    }
    return {
      name: s.name.trim() || `Subject ${i + 1}`,
      obtained: s.obtained,
      maximum: s.maximum,
      percentage: (s.obtained / s.maximum) * 100,
    };
  });
  const totalObtained = rows.reduce((s, r) => s + r.obtained, 0);
  const totalMax = rows.reduce((s, r) => s + r.maximum, 0);
  return {
    totalObtained,
    totalMax,
    percentage: (totalObtained / totalMax) * 100,
    subjects: rows,
  };
}
