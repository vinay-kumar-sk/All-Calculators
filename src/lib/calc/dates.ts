import {
  addDays,
  addMonths,
  addWeeks,
  addYears,
  differenceInCalendarDays,
  intervalToDuration,
  isValid,
  startOfDay,
  subDays,
  subMonths,
  subWeeks,
  subYears,
} from "date-fns";

export function parseISODate(iso: string): Date | null {
  if (!iso) return null;
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return null;
  const y = Number(m[1]);
  const mo = Number(m[2]);
  const d = Number(m[3]);
  const date = new Date(y, mo - 1, d);
  if (!isValid(date)) return null;
  if (date.getFullYear() !== y || date.getMonth() !== mo - 1 || date.getDate() !== d) {
    return null;
  }
  return startOfDay(date);
}

export type AgeResult = {
  years: number;
  months: number;
  days: number;
  totalDays: number;
  nextBirthday: Date;
  daysUntilBirthday: number;
};

export function calculateAge(dob: Date, asOf: Date): AgeResult {
  const start = startOfDay(dob);
  const end = startOfDay(asOf);
  if (end.getTime() < start.getTime()) {
    throw new Error("Date of birth cannot be after the “as of” date.");
  }
  const duration = intervalToDuration({ start, end });
  const years = duration.years ?? 0;
  const months = duration.months ?? 0;
  const days = duration.days ?? 0;
  const totalDays = differenceInCalendarDays(end, start);

  let next = new Date(end.getFullYear(), start.getMonth(), start.getDate());
  if (
    next.getMonth() !== start.getMonth() ||
    next.getDate() !== start.getDate()
  ) {
    next = new Date(end.getFullYear(), start.getMonth() + 1, 0);
  }
  if (next.getTime() <= end.getTime()) {
    next = new Date(end.getFullYear() + 1, start.getMonth(), start.getDate());
    if (next.getMonth() !== start.getMonth() || next.getDate() !== start.getDate()) {
      next = new Date(end.getFullYear() + 1, start.getMonth() + 1, 0);
    }
  }
  const daysUntilBirthday = differenceInCalendarDays(next, end);
  return { years, months, days, totalDays, nextBirthday: next, daysUntilBirthday };
}

export type DateDiffResult = {
  years: number;
  months: number;
  days: number;
  totalDays: number;
  weeks: number;
  weekRemainder: number;
  inverted: boolean;
};

export function dateDifference(start: Date, end: Date): DateDiffResult {
  const a = startOfDay(start);
  const b = startOfDay(end);
  const inverted = b.getTime() < a.getTime();
  const from = inverted ? b : a;
  const to = inverted ? a : b;
  const duration = intervalToDuration({ start: from, end: to });
  const totalDays = differenceInCalendarDays(to, from);
  return {
    years: duration.years ?? 0,
    months: duration.months ?? 0,
    days: duration.days ?? 0,
    totalDays,
    weeks: Math.floor(totalDays / 7),
    weekRemainder: totalDays % 7,
    inverted,
  };
}

export type DateUnit = "days" | "weeks" | "months" | "years";

export function dateAddSubtract(
  start: Date,
  amount: number,
  unit: DateUnit,
  mode: "add" | "subtract",
): Date {
  if (!Number.isFinite(amount) || amount < 0) {
    throw new Error("Enter a valid non-negative number.");
  }
  const n = Math.trunc(amount);
  const fns = {
    add: { days: addDays, weeks: addWeeks, months: addMonths, years: addYears },
    subtract: { days: subDays, weeks: subWeeks, months: subMonths, years: subYears },
  };
  return fns[mode][unit](startOfDay(start), n);
}

export type TimeDurationResult = {
  hours: number;
  minutes: number;
  seconds: number;
  totalMinutes: number;
  totalSeconds: number;
  crossedMidnight: boolean;
};

export function parseClock(
  hours: number,
  minutes: number,
  seconds: number,
  period?: "AM" | "PM",
  hour12?: boolean,
): number {
  if (!Number.isInteger(minutes) || minutes < 0 || minutes > 59) {
    throw new Error("Please enter minutes between 0 and 59.");
  }
  if (!Number.isInteger(seconds) || seconds < 0 || seconds > 59) {
    throw new Error("Please enter seconds between 0 and 59.");
  }
  let h = hours;
  if (hour12) {
    if (h < 1 || h > 12) throw new Error("Please enter an hour between 1 and 12.");
    if (period === "AM") h = h === 12 ? 0 : h;
    else if (period === "PM") h = h === 12 ? 12 : h + 12;
    else throw new Error("Choose AM or PM.");
  } else if (h < 0 || h > 23) {
    throw new Error("Please enter an hour between 0 and 23.");
  }
  return h * 3600 + minutes * 60 + seconds;
}

export function timeDuration(startSec: number, endSec: number): TimeDurationResult {
  let diff = endSec - startSec;
  const crossedMidnight = diff < 0;
  if (diff < 0) diff += 24 * 3600;
  const hours = Math.floor(diff / 3600);
  const minutes = Math.floor((diff % 3600) / 60);
  const seconds = diff % 60;
  return {
    hours,
    minutes,
    seconds,
    totalMinutes: Math.floor(diff / 60),
    totalSeconds: diff,
    crossedMidnight,
  };
}
