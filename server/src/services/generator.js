import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import { render } from "../templates/portfolio.template.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const GENERATED_DIR = path.resolve(__dirname, "../../generated");

const ACCENT_PALETTES = [
  { primary: "#2563eb", soft: "rgba(37, 99, 235, 0.12)" },   // Blue
  { primary: "#0d9488", soft: "rgba(13, 148, 136, 0.12)" },  // Teal
  { primary: "#7c3aed", soft: "rgba(124, 58, 237, 0.12)" },  // Violet
  { primary: "#db2777", soft: "rgba(219, 39, 119, 0.12)" },  // Rose
  { primary: "#d97706", soft: "rgba(217, 119, 6, 0.12)" },   // Amber
  { primary: "#059669", soft: "rgba(5, 150, 105, 0.12)" },   // Emerald
];

/**
 * Escapes HTML special characters to prevent XSS.
 */
export function escapeHtml(str) {
  if (str === null || str === undefined) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Validates that a URL uses http(s):// or mailto:. Returns null otherwise.
 */
export function safeUrl(url) {
  if (!url || typeof url !== "string") return null;
  const trimmed = url.trim();
  if (/^(https?:\/\/|mailto:)/i.test(trimmed)) {
    return trimmed;
  }
  return null;
}

/**
 * Formats a start/end date pair cleanly.
 */
function formatDateRange(start, end) {
  const s = (start || "").trim();
  const e = (end || "").trim();
  if (s && e) return `${s} - ${e}`;
  if (s) return `${s} - Present`;
  if (e) return e;
  return "";
}

/**
 * Computes 1-2 uppercase initials from a name.
 */
function getInitials(name) {
  if (!name || typeof name !== "string") return "P";
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "P";
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

/**
 * Deterministic accent palette index from a name string.
 */
function getAccentPalette(name) {
  const str = name || "Portfolio";
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash * 31 + str.charCodeAt(i)) >>> 0;
  }
  return ACCENT_PALETTES[hash % ACCENT_PALETTES.length];
}

/**
 * Derives a human-friendly label for a project/cert link.
 */
function deriveLinkLabel(url) {
  try {
    const host = new URL(url).hostname.toLowerCase().replace(/^www\./, "");
    if (host.includes("github.com")) return "GitHub";
    if (host.includes("gitlab.com")) return "GitLab";
    if (host.includes("youtube.com") || host.includes("youtu.be")) return "Video";
    return "Live Demo";
  } catch {
    return "Link";
  }
}

/**
 * Builds a sanitised, pre-escaped view model from a parsed profile
 * and renders it using the portfolio template.
 */
export function generatePortfolio(profile = {}) {
  const rawName = (profile.name || "").trim();
  const hasName = rawName.length > 0;
  const palette = getAccentPalette(rawName);

  const contactRaw = profile.contact || {};
  const emailUrl = contactRaw.email ? safeUrl(`mailto:${contactRaw.email.replace(/^mailto:/i, "")}`) : null;
  const contact = {
    email: contactRaw.email ? escapeHtml(contactRaw.email.trim()) : "",
    emailHref: emailUrl ? escapeHtml(emailUrl) : "",
    phone: contactRaw.phone ? escapeHtml(contactRaw.phone.trim()) : "",
    location: contactRaw.location ? escapeHtml(contactRaw.location.trim()) : "",
    linkedin: safeUrl(contactRaw.linkedin) ? escapeHtml(safeUrl(contactRaw.linkedin)) : "",
    github: safeUrl(contactRaw.github) ? escapeHtml(safeUrl(contactRaw.github)) : "",
    website: safeUrl(contactRaw.website) ? escapeHtml(safeUrl(contactRaw.website)) : "",
  };

  const experience = (profile.experience || [])
    .filter((e) => e && (e.role || e.company))
    .map((e) => ({
      role: escapeHtml((e.role || "").trim()),
      company: escapeHtml((e.company || "").trim()),
      location: escapeHtml((e.location || "").trim()),
      dateRange: escapeHtml(formatDateRange(e.start, e.end)),
      bullets: (e.description || []).map((b) => escapeHtml(b.trim())).filter(Boolean),
    }));

  const projects = (profile.projects || [])
    .filter((p) => p && p.title)
    .map((p) => ({
      title: escapeHtml(p.title.trim()),
      description: escapeHtml((p.description || "").trim()),
      techStack: (p.techStack || []).map((t) => escapeHtml(t.trim())).filter(Boolean),
      links: (p.links || [])
        .map((l) => safeUrl(l))
        .filter(Boolean)
        .map((url) => ({
          url: escapeHtml(url),
          label: escapeHtml(deriveLinkLabel(url)),
        })),
    }));

  const skills = (profile.skills || []).map((s) => escapeHtml(s.trim())).filter(Boolean);

  const education = (profile.education || [])
    .filter((e) => e && (e.institution || e.degree))
    .map((e) => ({
      institution: escapeHtml((e.institution || "").trim()),
      degree: escapeHtml((e.degree || "").trim()),
      field: escapeHtml((e.field || "").trim()),
      dateRange: escapeHtml(formatDateRange(e.startYear, e.endYear)),
      grade: escapeHtml((e.grade || "").trim()),
    }));

  const certifications = (profile.certifications || [])
    .filter((c) => (typeof c === "string" ? c.trim() : c && c.title))
    .map((c) => {
      if (typeof c === "string") {
        return { title: escapeHtml(c.trim()), issuer: "", year: "", link: "" };
      }
      const validLink = safeUrl(c.link);
      return {
        title: escapeHtml((c.title || "").trim()),
        issuer: escapeHtml((c.issuer || "").trim()),
        year: escapeHtml((c.year || "").trim()),
        link: validLink ? escapeHtml(validLink) : "",
      };
    });

  const about = (profile.about || "").trim();
  const hasContact = Boolean(
    contact.emailHref || contact.phone || contact.location || contact.linkedin || contact.github || contact.website
  );

  // Ordered list of sections that actually have data
  const sections = [];
  if (about) sections.push({ id: "about", label: "About" });
  if (experience.length > 0) sections.push({ id: "experience", label: "Experience" });
  if (projects.length > 0) sections.push({ id: "projects", label: "Projects" });
  if (skills.length > 0) sections.push({ id: "skills", label: "Skills" });
  if (education.length > 0) sections.push({ id: "education", label: "Education" });
  if (certifications.length > 0) sections.push({ id: "certifications", label: "Certifications" });
  if (hasContact) sections.push({ id: "contact", label: "Contact" });

  const vm = {
    title: hasName ? `${escapeHtml(rawName)} | Portfolio` : "Portfolio",
    hasName,
    name: escapeHtml(rawName),
    initials: escapeHtml(getInitials(rawName)),
    headline: escapeHtml((profile.headline || "").trim()),
    about: escapeHtml(about),
    accent: palette.primary,
    accentSoft: palette.soft,
    sections,
    experience,
    projects,
    skills,
    education,
    certifications,
    contact,
    hasContact,
    year: new Date().getFullYear(),
  };

  return render(vm);
}

/**
 * Saves generated HTML to server/generated/<id>/index.html.
 */
export async function savePortfolio(id, html) {
  const dir = path.join(GENERATED_DIR, id);
  await fs.mkdir(dir, { recursive: true });
  const filePath = path.join(dir, "index.html");
  await fs.writeFile(filePath, html, "utf-8");
  return filePath;
}

/**
 * Saves parsed profile JSON to server/generated/<id>/profile.json.
 */
export async function saveProfile(id, profile) {
  const dir = path.join(GENERATED_DIR, id);
  await fs.mkdir(dir, { recursive: true });
  const filePath = path.join(dir, "profile.json");
  await fs.writeFile(filePath, JSON.stringify(profile, null, 2), "utf-8");
  return filePath;
}
