export type TextStats = {
  words: number;
  characters: number;
  charactersNoSpaces: number;
  sentences: number;
  paragraphs: number;
  lines: number;
  readingMinutes: number;
};

export function analyzeText(text: string): TextStats {
  const characters = text.length;
  const charactersNoSpaces = text.replace(/\s/g, "").length;
  const lines = text === "" ? 0 : text.split(/\n/).length;
  const paragraphs =
    text.trim() === "" ? 0 : text.split(/\n\s*\n/).filter((p) => p.trim().length > 0).length;
  const words = text.trim() === "" ? 0 : text.trim().split(/\s+/).filter(Boolean).length;
  const sentences =
    text.trim() === ""
      ? 0
      : (text.match(/[.!?…]+(?:\s|$)/g) || []).length || (text.trim() ? 1 : 0);
  const readingMinutes = words / 200;
  return {
    words,
    characters,
    charactersNoSpaces,
    sentences,
    paragraphs,
    lines,
    readingMinutes,
  };
}

export function formatReadingTime(minutes: number): string {
  if (minutes <= 0) return "0 min";
  if (minutes < 1) return "< 1 min";
  const m = Math.round(minutes);
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60);
  const rem = m % 60;
  return rem ? `${h} h ${rem} min` : `${h} h`;
}
