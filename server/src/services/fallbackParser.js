import nlp from "compromise";
import { emptyProfile, profileSchema } from "../schema/profile.js";
import { classifyLinks } from "./pdfLinks.js";
import { extractContact } from "./rules/contact.js";
import { splitSections } from "./rules/sections.js";
import { extractSkills } from "./rules/skillsDict.js";
import {
  extractExperience,
  extractEducation,
  extractProjects,
  extractCertifications,
} from "./rules/entries.js";

const ROLE_KEYWORDS_RE = /\b(developer|engineer|analyst|intern|student|designer|scientist|architect|manager|consultant|specialist|lead)\b/i;

/**
 * Extracts candidate name and headline from the header block.
 */
function extractNameAndHeadline(headerLines) {
  let name = null;
  let headline = null;
  let nameIdx = -1;

  for (let i = 0; i < headerLines.length; i++) {
    const line = headerLines[i].trim();
    if (!line) continue;
    if (/@|https?:\/\/|linkedin\.com|github\.com|\d{5,}/i.test(line)) continue;

    const words = line.split(/\s+/);
    const isCapitalized = words.length >= 2 && words.length <= 4 && words.every((w) => /^[A-Z][a-zA-Z.-]*$/.test(w));
    const people = nlp(line).people().out("array");

    if (isCapitalized || people.length > 0) {
      name = line;
      nameIdx = i;
      break;
    }
  }

  if (nameIdx !== -1) {
    for (let i = nameIdx + 1; i < headerLines.length; i++) {
      const line = headerLines[i].trim();
      if (!line || /@|https?:\/\/|\d{5,}/.test(line)) continue;
      if (ROLE_KEYWORDS_RE.test(line) || i === nameIdx + 1) {
        headline = line;
        break;
      }
    }
  }

  return { name, headline };
}

/**
 * Tier 2 fallback parser (rule-based + compromise NLP).
 * Never throws: returns whatever was found, validated against profileSchema.
 */
export function parseWithRules(text = "", links = []) {
  try {
    const lines = (text || "").split(/\r?\n/).map((l) => l.trim());
    const { header, sections } = splitSections(lines);
    const classified = classifyLinks(links);

    const { name, headline } = extractNameAndHeadline(header);
    const contact = extractContact(header, text, links);

    const aboutText = sections.about
      .map((l) => l.replace(/^[•\-*–—]\s+/, "").trim())
      .filter(Boolean)
      .join(" ")
      .trim();

    const rawProfile = {
      name,
      headline,
      about: aboutText || null,
      aboutSource: aboutText ? "resume" : null,
      education: extractEducation(sections.education),
      experience: extractExperience(sections.experience),
      skills: extractSkills(sections.skills),
      projects: extractProjects(sections.projects, classified.other),
      certifications: extractCertifications(sections.certifications, classified.other),
      contact,
    };

    const validated = profileSchema.safeParse(rawProfile);
    return validated.success ? validated.data : emptyProfile();
  } catch (err) {
    console.warn("fallbackParser.parseWithRules error:", err?.message || err);
    return emptyProfile();
  }
}
