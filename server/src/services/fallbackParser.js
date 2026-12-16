import { emptyProfile } from "../schema/profile.js";
import { classifyLinks } from "./pdfLinks.js";

/**
 * Tier 2 fallback parser (rule-based + NLP).
 * TODO (Step 4): Implement full regex + compromise NLP extraction
 * (including extracting an existing About section without generating one).
 *
 * @param {string} text
 * @param {Array<{ page: number, url: string, label: string }>} links
 */
export function parseWithRules(text, links = []) {
  const profile = emptyProfile();
  const classified = classifyLinks(links);

  profile.contact.email = classified.email;
  profile.contact.phone = classified.phone;
  profile.contact.linkedin = classified.linkedin;
  profile.contact.github = classified.github;
  profile.contact.website = classified.website;

  return profile;
}
