const MONTHS =
  "(?:Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:tember)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)";

export const DATE_RANGE_RE = new RegExp(
  `((?:${MONTHS}\\s+\\d{4}|\\d{1,2}\\/\\d{4}|\\d{4}))\\s*(?:-|–|—|to)\\s*((?:${MONTHS}\\s+\\d{4}|\\d{1,2}\\/\\d{4}|\\d{4}|Present|Current|Now))`,
  "i"
);

/**
 * Extracts { start, end, rest } from a line containing a date range, or null.
 */
export function extractDateRange(line) {
  const m = line.match(DATE_RANGE_RE);
  if (!m) return null;
  const start = m[1].trim();
  const end = m[2].trim();
  const rest = line.replace(m[0], "").replace(/[|·,]+$/, "").trim();
  return { start, end, rest };
}
