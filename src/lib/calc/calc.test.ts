import assert from "node:assert/strict";
import { test } from "node:test";
import { calculatePercentage } from "./percentage.ts";
import { calculateAge, dateAddSubtract, parseISODate, timeDuration, parseClock } from "./dates.ts";
import { convertUnit } from "./units.ts";
import { calculateDiscount, calculateEmi, calculateGst, calculateSip, calculateCompound, calculateProfit } from "./finance.ts";
import { calculateAttendance, calculateCgpa, calculateMarks } from "./education.ts";
import { calculateBmiMetric } from "./health.ts";
import { calculateArea } from "./geometry.ts";
import { calculateFuelCost } from "./fuel.ts";
import { evaluateExpression } from "./scientific.ts";
import { analyzeText } from "./text.ts";

test("percentage of a number", () => {
  assert.equal(calculatePercentage("of", 20, 500).value, 100);
});

test("x is what percent of y", () => {
  assert.equal(calculatePercentage("is", 50, 200).value, 25);
});

test("percentage increase", () => {
  assert.equal(calculatePercentage("increase", 100, 120).value, 20);
});

test("percentage decrease", () => {
  const v = calculatePercentage("decrease", 120, 100).value;
  assert.ok(Math.abs(v - 100 / 6) < 1e-10);
});

test("percent of zero denominator", () => {
  assert.throws(() => calculatePercentage("is", 1, 0));
});

test("age leap year", () => {
  const dob = parseISODate("2000-02-29");
  const asOf = parseISODate("2024-02-29");
  assert.ok(dob && asOf);
  const age = calculateAge(dob, asOf);
  assert.equal(age.years, 24);
  assert.equal(age.months, 0);
  assert.equal(age.days, 0);
});

test("date add month-end", () => {
  const start = parseISODate("2026-01-31");
  assert.ok(start);
  const out = dateAddSubtract(start, 1, "months", "add");
  assert.equal(out.getMonth(), 1);
  assert.ok(out.getDate() === 28);
});

test("time duration crosses midnight", () => {
  const start = parseClock(11, 0, 0, "PM", true);
  const end = parseClock(2, 0, 0, "AM", true);
  const d = timeDuration(start, end);
  assert.equal(d.hours, 3);
  assert.equal(d.crossedMidnight, true);
});

test("unit conversions", () => {
  assert.ok(Math.abs(convertUnit("length", 5, "km", "mi") - 3.106855) < 1e-5);
  assert.equal(convertUnit("temperature", 25, "C", "F"), 77);
  assert.equal(convertUnit("data", 1, "GB", "MB"), 1024);
});

test("discount stacked", () => {
  const r = calculateDiscount(1000, 20, 10);
  assert.equal(r.finalPrice, 720);
});

test("emi zero rate", () => {
  const r = calculateEmi(12000, 0, 12, "months");
  assert.equal(r.emi, 1000);
});

test("gst exclusive 18%", () => {
  const r = calculateGst(1000, 18, false);
  assert.equal(r.gst, 180);
  assert.equal(r.total, 1180);
  assert.equal(r.cgst, 90);
});

test("gst inclusive 18%", () => {
  const r = calculateGst(1180, 18, true);
  assert.ok(Math.abs(r.base - 1000) < 1e-9);
});

test("bmi", () => {
  const r = calculateBmiMetric(170, 65);
  assert.ok(Math.abs(r.bmi - 22.491) < 0.01);
  assert.equal(r.category.label, "Normal weight");
});

test("attendance needed for 75%", () => {
  const r = calculateAttendance(100, 72, 75);
  assert.equal(r.needed, 12);
});

test("cgpa weighted", () => {
  const r = calculateCgpa(
    [
      { name: "S1", sgpa: 8, credits: 22 },
      { name: "S2", sgpa: 9, credits: 24 },
    ],
    "weighted",
  );
  assert.ok(Math.abs(r.cgpa - (8 * 22 + 9 * 24) / 46) < 1e-10);
});

test("marks percentage", () => {
  const r = calculateMarks([
    { name: "A", obtained: 80, maximum: 100 },
    { name: "B", obtained: 70, maximum: 100 },
    { name: "C", obtained: 90, maximum: 100 },
  ]);
  assert.equal(r.percentage, 80);
});

test("sip and compound", () => {
  const sip = calculateSip(5000, 12, 10);
  assert.ok(sip.estimatedValue > sip.invested);
  const c = calculateCompound(10000, 8, 5, "quarterly");
  assert.ok(Math.abs(c.finalAmount - 14859.47) < 1);
});

test("profit margin vs markup", () => {
  const r = calculateProfit(80, 100);
  assert.equal(r.profit, 20);
  assert.equal(r.markupPct, 25);
  assert.equal(r.marginPct, 20);
});

test("area rectangle", () => {
  const r = calculateArea("rectangle", { length: 4, width: 6 }, "m");
  assert.equal(r.area, 24);
  assert.equal(r.perimeter, 20);
});

test("fuel cost", () => {
  const r = calculateFuelCost(300, 15, 100, "km", "kmpl");
  assert.equal(r.fuel, 20);
  assert.equal(r.cost, 2000);
});

test("scientific calculator", () => {
  assert.equal(evaluateExpression("20% of nothing".replace(" of nothing", ""), "deg"), 0.2);
  assert.ok(Math.abs(evaluateExpression("sin(30)", "deg") - 0.5) < 1e-10);
  assert.equal(evaluateExpression("2^10", "deg"), 1024);
  assert.equal(evaluateExpression("5!", "deg"), 120);
  assert.equal(evaluateExpression("(2+3)*4", "deg"), 20);
  assert.throws(() => evaluateExpression("1/0", "deg"));
});

test("word counter", () => {
  const s = analyzeText("Hello world.");
  assert.equal(s.words, 2);
});
