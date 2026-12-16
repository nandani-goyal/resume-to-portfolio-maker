import { classifyLinks } from "../pdfLinks.js";

const EMAIL_RE = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/;
const PHONE_RE = /(?:\+?\d{1,3}[\s.-]?)?(?:\(?\d{3,5}\)?[\s.-]?)?\d{3,5}[\s.-]?\d{4,5}/;
const LINKEDIN_RE = /(?:https?:\/\/)?(?:www\.)?linkedin\.com\/in\/[a-zA-Z0-9_-]+/i;
const GITHUB_RE = /(?:https?:\/\/)?(?:www\.)?github\.com\/[a-zA-Z0-9_-]+(?![a-zA-Z0-9_/-])/i;
const URL_RE = /https?:\/\/[^\s)>,]+/gi;
const LOCATION_RE = /\b([A-Z][a-zA-Z\s.-]{1,25}),\s*([A-Z][a-zA-Z\s.-]{1,25})\b/;

/**
 * Extracts contact info, prioritizing PDF hyperlinks over regex matches.
 */
export function extractContact(headerLines, fullText, links = []) {
  const classified = classifyLinks(links);
  const contact = {
    email: classified.email || null,
    phone: classified.phone || null,
    location: null,
    linkedin: classified.linkedin || null,
    github: classified.github || null,
    website: classified.website || null,
  };

  if (!contact.email) {
    const m = fullText.match(EMAIL_RE);
    if (m) contact.email = m[0];
  }

  if (!contact.phone) {
    for (const line of headerLines) {
      const m = line.match(PHONE_RE);
      if (m) {
        const digits = m[0].replace(/\D/g, "");
        if (digits.length >= 10 && digits.length <= 13) {
          contact.phone = m[0].trim();
          break;
        }
      }
    }
  }

  if (!contact.linkedin) {
    const m = fullText.match(LINKEDIN_RE);
    if (m) contact.linkedin = m[0].startsWith("http") ? m[0] : `https://${m[0]}`;
  }

  if (!contact.github) {
    const m = fullText.match(GITHUB_RE);
    if (m) contact.github = m[0].startsWith("http") ? m[0] : `https://${m[0]}`;
  }

  if (!contact.website) {
    const urls = fullText.match(URL_RE) || [];
    for (const u of urls) {
      const lower = u.toLowerCase();
      if (!lower.includes("linkedin.com") && !lower.includes("github.com")) {
        contact.website = u;
        break;
      }
    }
  }

  // Look for "City, State/Country" in the header block
  for (const line of headerLines) {
    if (EMAIL_RE.test(line) || /https?:\/\//i.test(line)) continue;
    const m = line.match(LOCATION_RE);
    if (m) {
      contact.location = `${m[1].trim()}, ${m[2].trim()}`;
      break;
    }
  }

  return contact;
}
