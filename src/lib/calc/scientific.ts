export type AngleMode = "deg" | "rad";

const MAX_TOKENS = 256;
const MAX_FACT = 170;

function toRad(value: number, mode: AngleMode): number {
  return mode === "deg" ? (value * Math.PI) / 180 : value;
}

function fromRad(value: number, mode: AngleMode): number {
  return mode === "deg" ? (value * 180) / Math.PI : value;
}

function factorial(n: number): number {
  if (!Number.isInteger(n) || n < 0) {
    throw new Error("Factorial is only defined for non-negative integers.");
  }
  if (n > MAX_FACT) throw new Error("Factorial is too large to calculate.");
  let r = 1;
  for (let i = 2; i <= n; i++) r *= i;
  return r;
}

type Tok =
  | { t: "num"; v: number }
  | { t: "op"; v: string }
  | { t: "fn"; v: string }
  | { t: "lp" }
  | { t: "rp" }
  | { t: "post"; v: string };

const FNS = new Set([
  "sin",
  "cos",
  "tan",
  "asin",
  "acos",
  "atan",
  "log",
  "ln",
  "sqrt",
  "abs",
]);

const PREC: Record<string, number> = {
  "+": 1,
  "-": 1,
  "*": 2,
  "/": 2,
  "^": 4,
  "u-": 5,
};

function tokenize(input: string): Tok[] {
  const s = input.replace(/\s+/g, "");
  if (s.length > 400) throw new Error("Expression is too long.");
  const tokens: Tok[] = [];
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (c >= "0" && c <= "9" || c === ".") {
      const start = i;
      i++;
      while (i < s.length && ((s[i] >= "0" && s[i] <= "9") || s[i] === ".")) i++;
      if (i < s.length && (s[i] === "e" || s[i] === "E")) {
        i++;
        if (s[i] === "+" || s[i] === "-") i++;
        while (i < s.length && s[i] >= "0" && s[i] <= "9") i++;
      }
      const n = Number(s.slice(start, i));
      if (!Number.isFinite(n)) throw new Error("Invalid number.");
      tokens.push({ t: "num", v: n });
      continue;
    }
    if ((c >= "a" && c <= "z") || (c >= "A" && c <= "Z") || c === "π") {
      if (c === "π") {
        tokens.push({ t: "num", v: Math.PI });
        i++;
        continue;
      }
      const start = i;
      i++;
      while (i < s.length && /[a-zA-Z]/.test(s[i])) i++;
      const name = s.slice(start, i).toLowerCase();
      if (name === "pi") tokens.push({ t: "num", v: Math.PI });
      else if (name === "e") tokens.push({ t: "num", v: Math.E });
      else if (FNS.has(name)) tokens.push({ t: "fn", v: name });
      else throw new Error(`Unknown name: ${name}`);
      continue;
    }
    if (c === "(") {
      tokens.push({ t: "lp" });
      i++;
      continue;
    }
    if (c === ")") {
      tokens.push({ t: "rp" });
      i++;
      continue;
    }
    if (c === "!" || c === "%") {
      tokens.push({ t: "post", v: c });
      i++;
      continue;
    }
    if (c === "+" || c === "-" || c === "*" || c === "/" || c === "^" || c === "×" || c === "÷") {
      const v = c === "×" ? "*" : c === "÷" ? "/" : c;
      tokens.push({ t: "op", v });
      i++;
      continue;
    }
    throw new Error(`Unexpected character: ${c}`);
  }

  const out: Tok[] = [];
  for (let k = 0; k < tokens.length; k++) {
    const tok = tokens[k];
    const prev = out[out.length - 1];
    if (
      tok.t === "op" &&
      tok.v === "-" &&
      (!prev || prev.t === "op" || prev.t === "lp" || prev.t === "fn")
    ) {
      out.push({ t: "op", v: "u-" });
      continue;
    }
    if (prev && (prev.t === "num" || prev.t === "rp" || prev.t === "post") && (tok.t === "fn" || tok.t === "lp" || (tok.t === "num" && (tok as { v: number }).v === Math.PI || (tok.t === "num" && tok.v === Math.E)))) {
      if (tok.t === "fn" || tok.t === "lp" || tok.t === "num") {
        out.push({ t: "op", v: "*" });
      }
    }
    out.push(tok);
  }
  if (out.length > MAX_TOKENS) throw new Error("Expression is too complex.");
  return out;
}

function toRpn(tokens: Tok[]): Tok[] {
  const output: Tok[] = [];
  const stack: Tok[] = [];
  for (const tok of tokens) {
    if (tok.t === "num") output.push(tok);
    else if (tok.t === "fn") stack.push(tok);
    else if (tok.t === "post") {
      output.push(tok);
    } else if (tok.t === "op") {
      while (stack.length) {
        const top = stack[stack.length - 1];
        if (top.t !== "op") break;
        const pTop = PREC[top.v] ?? 0;
        const pCur = PREC[tok.v] ?? 0;
        const rightAssoc = tok.v === "^" || tok.v === "u-";
        if (pTop > pCur || (pTop === pCur && !rightAssoc)) {
          output.push(stack.pop()!);
        } else break;
      }
      stack.push(tok);
    } else if (tok.t === "lp") stack.push(tok);
    else if (tok.t === "rp") {
      let found = false;
      while (stack.length) {
        const t = stack.pop()!;
        if (t.t === "lp") {
          found = true;
          break;
        }
        output.push(t);
      }
      if (!found) throw new Error("Mismatched parentheses.");
      const top = stack[stack.length - 1];
      if (top && top.t === "fn") output.push(stack.pop()!);
    }
  }
  while (stack.length) {
    const t = stack.pop()!;
    if (t.t === "lp" || t.t === "rp") throw new Error("Mismatched parentheses.");
    output.push(t);
  }
  return output;
}

function applyFn(name: string, x: number, mode: AngleMode): number {
  switch (name) {
    case "sin":
      return Math.sin(toRad(x, mode));
    case "cos":
      return Math.cos(toRad(x, mode));
    case "tan": {
      const rad = toRad(x, mode);
      const c = Math.cos(rad);
      if (Math.abs(c) < 1e-12) throw new Error("Tangent is undefined at that angle.");
      return Math.sin(rad) / c;
    }
    case "asin":
      if (x < -1 || x > 1) throw new Error("asin is only defined for values between -1 and 1.");
      return fromRad(Math.asin(x), mode);
    case "acos":
      if (x < -1 || x > 1) throw new Error("acos is only defined for values between -1 and 1.");
      return fromRad(Math.acos(x), mode);
    case "atan":
      return fromRad(Math.atan(x), mode);
    case "log":
      if (x <= 0) throw new Error("Log is only defined for positive numbers.");
      return Math.log10(x);
    case "ln":
      if (x <= 0) throw new Error("Natural log is only defined for positive numbers.");
      return Math.log(x);
    case "sqrt":
      if (x < 0) throw new Error("Square root is not defined for negative numbers.");
      return Math.sqrt(x);
    case "abs":
      return Math.abs(x);
    default:
      throw new Error("Unknown function.");
  }
}

function evalRpn(rpn: Tok[], mode: AngleMode): number {
  const st: number[] = [];
  for (const tok of rpn) {
    if (tok.t === "num") st.push(tok.v);
    else if (tok.t === "post") {
      if (st.length < 1) throw new Error("Incomplete expression.");
      const a = st.pop()!;
      if (tok.v === "!") st.push(factorial(a));
      else st.push(a / 100);
    } else if (tok.t === "fn") {
      if (st.length < 1) throw new Error("Incomplete expression.");
      st.push(applyFn(tok.v, st.pop()!, mode));
    } else if (tok.t === "op") {
      if (tok.v === "u-") {
        if (st.length < 1) throw new Error("Incomplete expression.");
        st.push(-st.pop()!);
        continue;
      }
      if (st.length < 2) throw new Error("Incomplete expression.");
      const b = st.pop()!;
      const a = st.pop()!;
      let r: number;
      switch (tok.v) {
        case "+":
          r = a + b;
          break;
        case "-":
          r = a - b;
          break;
        case "*":
          r = a * b;
          break;
        case "/":
          if (b === 0) throw new Error("Cannot divide by zero.");
          r = a / b;
          break;
        case "^":
          r = Math.pow(a, b);
          break;
        default:
          throw new Error("Unknown operator.");
      }
      if (!Number.isFinite(r)) throw new Error("Result is not a finite number.");
      st.push(r);
    }
  }
  if (st.length !== 1) throw new Error("Incomplete or invalid expression.");
  const result = st[0];
  if (!Number.isFinite(result)) throw new Error("Result is not a finite number.");
  return result;
}

export function evaluateExpression(input: string, mode: AngleMode): number {
  const trimmed = input.trim();
  if (!trimmed) throw new Error("Enter an expression.");
  const tokens = tokenize(trimmed);
  const rpn = toRpn(tokens);
  return evalRpn(rpn, mode);
}
