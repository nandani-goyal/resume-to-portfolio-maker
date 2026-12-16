import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf.mjs";

/**
 * Extracts all clickable hyperlinks from a PDF buffer along with their visible labels.
 * Never throws: returns [] on any failure and logs a warning.
 *
 * @param {Buffer} buffer
 * @returns {Promise<Array<{ page: number, url: string, label: string }>>}
 */
export async function extractLinks(buffer) {
  if (!buffer || !Buffer.isBuffer(buffer) || buffer.length === 0) {
    return [];
  }

  try {
    // Pass a Uint8Array copy so pdfjs-dist doesn't detach the original Buffer
    const data = new Uint8Array(buffer);
    const loadingTask = pdfjsLib.getDocument({
      data,
      verbosity: 0,
      disableFontFace: true,
      useSystemFonts: false,
      isEvalSupported: false,
    });

    const pdf = await loadingTask.promise;
    const rawLinks = [];

    for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
      const page = await pdf.getPage(pageNum);
      const annotations = await page.getAnnotations();
      const linkAnnots = annotations.filter(
        (a) => a.subtype === "Link" && typeof a.url === "string" && a.url.trim()
      );

      if (linkAnnots.length === 0) continue;

      const textContent = await page.getTextContent();
      const items = textContent.items || [];

      for (const annot of linkAnnots) {
        const url = annot.url.trim();
        const label = findLabelForRect(annot.rect, items);
        rawLinks.push({ page: pageNum, url, label });
      }
    }

    // Deduplicate by URL, preferring non-empty labels
    const seen = new Map();
    for (const item of rawLinks) {
      const key = item.url.toLowerCase();
      if (!seen.has(key)) {
        seen.set(key, item);
      } else if (!seen.get(key).label && item.label) {
        seen.set(key, item);
      }
    }

    return Array.from(seen.values());
  } catch (err) {
    console.warn("pdfLinks.extractLinks failed:", err?.message || err);
    return [];
  }
}

/**
 * Finds visible text items lying inside or near an annotation's [x1, y1, x2, y2] rect.
 */
function findLabelForRect(rect, textItems) {
  if (!Array.isArray(rect) || rect.length < 4) return "";

  const [rx1, ry1, rx2, ry2] = rect;
  const minX = Math.min(rx1, rx2) - 4;
  const maxX = Math.max(rx1, rx2) + 4;
  const minY = Math.min(ry1, ry2) - 4;
  const maxY = Math.max(ry1, ry2) + 4;

  const matched = [];
  for (const item of textItems) {
    if (!item.str || !item.transform) continue;
    const x = item.transform[4];
    const y = item.transform[5];
    const w = item.width || 0;
    const itemRight = x + w;

    // Check horizontal overlap and vertical proximity
    const overlapsX = itemRight >= minX && x <= maxX;
    const overlapsY = y >= minY && y <= maxY;

    if (overlapsX && overlapsY) {
      matched.push(item.str);
    }
  }

  return matched.join(" ").replace(/\s+/g, " ").trim();
}

/**
 * Classifies extracted PDF links into structured contact fields and remaining links.
 *
 * @param {Array<{ page: number, url: string, label: string }>} links
 * @returns {{ email: string|null, phone: string|null, linkedin: string|null, github: string|null, website: string|null, other: Array<{ page: number, url: string, label: string }> }}
 */
export function classifyLinks(links = []) {
  const result = {
    email: null,
    phone: null,
    linkedin: null,
    github: null,
    website: null,
    other: [],
  };

  for (const link of links) {
    const url = (link.url || "").trim();
    const lower = url.toLowerCase();

    if (lower.startsWith("mailto:")) {
      if (!result.email) {
        result.email = url.slice(7).split("?")[0].trim() || null;
      }
      continue;
    }

    if (lower.startsWith("tel:")) {
      if (!result.phone) {
        result.phone = url.slice(4).trim() || null;
      }
      continue;
    }

    if (!lower.startsWith("http://") && !lower.startsWith("https://")) {
      continue;
    }

    try {
      const parsed = new URL(url);
      const host = parsed.hostname.toLowerCase().replace(/^www\./, "");
      const pathParts = parsed.pathname.split("/").filter(Boolean);

      // LinkedIn profile: linkedin.com/in/<user>
      if (host === "linkedin.com" && pathParts[0] === "in" && pathParts[1]) {
        if (!result.linkedin) result.linkedin = url;
        continue;
      }

      // GitHub profile root: github.com/<user> (no repo path)
      if (host === "github.com" && pathParts.length === 1) {
        if (!result.github) result.github = url;
        continue;
      }

      result.other.push(link);
    } catch {
      // Ignore malformed URLs
    }
  }

  // If exactly one remaining "other" link looks like a personal site, promote it to website
  const personalCandidates = result.other.filter((item) => {
    const label = (item.label || "").toLowerCase();
    if (
      label.includes("portfolio") ||
      label.includes("website") ||
      label.includes("blog")
    ) {
      return true;
    }
    try {
      const parsed = new URL(item.url);
      const pathParts = parsed.pathname.split("/").filter(Boolean);
      return pathParts.length === 0; // bare domain
    } catch {
      return false;
    }
  });

  if (personalCandidates.length === 1) {
    result.website = personalCandidates[0].url;
    result.other = result.other.filter((item) => item !== personalCandidates[0]);
  }

  return result;
}
