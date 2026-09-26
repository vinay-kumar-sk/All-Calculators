const FAVORITES_KEY = "toolbox-favorites";
const RECENT_KEY = "toolbox-recent";
const THEME_KEY = "toolbox-theme";
const MAX_RECENT = 8;

function canUseStorage(): boolean {
  try {
    const k = "__tb_test__";
    window.localStorage.setItem(k, "1");
    window.localStorage.removeItem(k);
    return true;
  } catch {
    return false;
  }
}

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined" || !canUseStorage()) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown): void {
  if (typeof window === "undefined" || !canUseStorage()) return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Quota or privacy mode — ignore.
  }
}

export function getFavorites(): string[] {
  const ids = readJson<string[]>(FAVORITES_KEY, []);
  return Array.isArray(ids) ? ids.filter((id) => typeof id === "string") : [];
}

export function setFavorites(ids: string[]): void {
  writeJson(FAVORITES_KEY, ids);
}

export function toggleFavorite(id: string): string[] {
  const current = getFavorites();
  const next = current.includes(id) ? current.filter((x) => x !== id) : [...current, id];
  setFavorites(next);
  return next;
}

export function getRecent(): string[] {
  const ids = readJson<string[]>(RECENT_KEY, []);
  return Array.isArray(ids) ? ids.filter((id) => typeof id === "string") : [];
}

export function recordRecent(id: string): string[] {
  const current = getRecent().filter((x) => x !== id);
  const next = [id, ...current].slice(0, MAX_RECENT);
  writeJson(RECENT_KEY, next);
  return next;
}

export type ThemePref = "light" | "dark";

export function getTheme(): ThemePref {
  const t = readJson<ThemePref | null>(THEME_KEY, null);
  return t === "dark" ? "dark" : "light";
}

export function setTheme(theme: ThemePref): void {
  if (typeof window === "undefined" || !canUseStorage()) return;
  try {
    window.localStorage.setItem(THEME_KEY, theme);
  } catch {
    // ignore
  }
}

export { THEME_KEY };
