import { classifyLinks } from "./pdfLinks.js";

/**
 * Normalizes a URL for loose comparison (strips protocol, www., trailing slash).
 */
function normalizeUrl(url) {
  return (url || "")
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/^www\./, "")
    .replace(/\/+$/, "");
}

/**
 * Checks whether a value appears in sourceText or in the extracted PDF links.
 */
function appearsInSource(value, sourceText, links, isPhone = false) {
  if (!value) return false;

  if (isPhone) {
    const targetDigits = value.replace(/\D/g, "");
    if (targetDigits.length < 7) return false;
    const sourceDigits = (sourceText || "").replace(/\D/g, "");
    if (sourceDigits.includes(targetDigits)) return true;
    return links.some((l) => (l.url || "").replace(/\D/g, "").includes(targetDigits));
  }

  const normVal = normalizeUrl(value);
  const lowerSource = (sourceText || "").toLowerCase();
  const normSource = normalizeUrl(lowerSource);

  if (lowerSource.includes(value.trim().toLowerCase()) || normSource.includes(normVal)) {
    return true;
  }

  return links.some((l) => normalizeUrl(l.url) === normVal || (l.url || "").toLowerCase().includes(value.trim().toLowerCase()));
}

/**
 * Verifies and cleans a parsed profile against the original source text and PDF links.
 *
 * @param {object} rawProfile
 * @param {string} sourceText
 * @param {Array<{ page: number, url: string, label: string }>} links
 * @returns {{ profile: object, removed: string[], warnings: string[] }}
 */
export function verifyProfile(rawProfile, sourceText = "", links = []) {
  const removed = [];
  const warnings = [];
  const profile = structuredClone(rawProfile);

  // 1. Hyperlink ground truth wins for contact fields
  const classified = classifyLinks(links);
  profile.contact = profile.contact || {};

  for (const field of ["email", "phone", "linkedin", "github", "website"]) {
    if (classified[field]) {
      profile.contact[field] = classified[field];
    }
  }

  // 2. Verify remaining contact fields and project/certification links against source
  const skipSourceCheck = !sourceText.trim() && links.length === 0;

  if (!skipSourceCheck) {
    for (const field of ["email", "phone", "linkedin", "github", "website"]) {
      const val = profile.contact[field];
      if (!val) continue;
      const isPhone = field === "phone";
      if (!appearsInSource(val, sourceText, links, isPhone)) {
        removed.push(`contact.${field}: ${val}`);
        profile.contact[field] = null;
      }
    }

    // Verify project links
    if (Array.isArray(profile.projects)) {
      for (const proj of profile.projects) {
        if (!Array.isArray(proj.links)) continue;
        proj.links = proj.links.filter((link) => {
          const ok = appearsInSource(link, sourceText, links, false);
          if (!ok) removed.push(`project.link: ${link}`);
          return ok;
        });
      }
    }

    // Verify certification links
    if (Array.isArray(profile.certifications)) {
      for (const cert of profile.certifications) {
        if (cert && typeof cert === "object" && cert.link) {
          if (!appearsInSource(cert.link, sourceText, links, false)) {
            removed.push(`certification.link: ${cert.link}`);
            cert.link = null;
          }
        }
      }
    }
  }

  // 3. Generated-about guard: reject fabricated years-of-experience or unseen digits
  if (profile.aboutSource === "generated" && profile.about) {
    const hasYearsClaim = /\b\d+\+?\s*years?\b/i.test(profile.about);
    const aboutDigits = profile.about.match(/\b\d+\b/g) || [];
    const unseenDigit = aboutDigits.some((d) => !(sourceText || "").includes(d));

    if (hasYearsClaim || unseenDigit) {
      profile.about = null;
      profile.aboutSource = null;
      warnings.push("Generated summary was removed because it contained unverified numbers.");
    }
  }

  // 4. Clean: trim strings, dedupe skills (max 40), drop empty/meaningless entries
  if (typeof profile.name === "string") profile.name = profile.name.trim() || null;
  if (typeof profile.headline === "string") profile.headline = profile.headline.trim() || null;
  if (typeof profile.about === "string") profile.about = profile.about.trim() || null;

  // Dedupe skills case-insensitively, cap at 40
  const seenSkills = new Set();
  profile.skills = (profile.skills || [])
    .map((s) => (typeof s === "string" ? s.trim() : ""))
    .filter((s) => {
      if (!s) return false;
      const key = s.toLowerCase();
      if (seenSkills.has(key)) return false;
      seenSkills.add(key);
      return true;
    })
    .slice(0, 40);

  profile.education = (profile.education || []).filter(
    (e) => e && typeof e.institution === "string" && e.institution.trim().length > 0
  );

  profile.experience = (profile.experience || [])
    .filter((e) => e && typeof e.role === "string" && e.role.trim().length > 0)
    .map((e) => ({
      ...e,
      description: (e.description || []).map((d) => d.trim()).filter(Boolean),
    }));

  profile.projects = (profile.projects || [])
    .filter((p) => p && typeof p.title === "string" && p.title.trim().length > 0)
    .map((p) => ({
      ...p,
      techStack: (p.techStack || []).map((t) => t.trim()).filter(Boolean),
      links: (p.links || []).map((l) => l.trim()).filter(Boolean),
    }));

  profile.certifications = (profile.certifications || []).filter((c) => {
    if (typeof c === "string") return c.trim().length > 0;
    return c && typeof c.title === "string" && c.title.trim().length > 0;
  });

  return { profile, removed, warnings };
}
