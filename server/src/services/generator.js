import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import { render } from "../templates/portfolio.template.js";
import { resolveImages } from "../templates/images.config.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const GENERATED_DIR = path.resolve(__dirname, "../../generated");

const SKILL_CATEGORY_RULES = [
  ["Languages", ["javascript", "typescript", "python", "java", "c", "c++", "c#", "go", "rust", "ruby", "php", "swift", "kotlin", "scala", "r", "dart", "sql"]],
  ["Frontend", ["html", "html5", "css", "css3", "sass", "scss", "tailwind css", "bootstrap", "material ui", "chakra ui", "react", "react.js", "next.js", "vue.js", "nuxt.js", "angular", "svelte", "redux", "zustand", "react query", "webassembly"]],
  ["Backend", ["node.js", "express", "express.js", "nestjs", "fastify", "django", "flask", "fastapi", "spring boot", "asp.net", "ruby on rails", "laravel", "graphql", "rest api", "restful apis", "grpc", "websockets", "socket.io"]],
  ["Databases", ["postgresql", "mysql", "sqlite", "mongodb", "redis", "firebase", "supabase", "dynamodb", "cassandra", "elasticsearch", "prisma", "mongoose"]],
  ["Cloud & DevOps", ["docker", "kubernetes", "aws", "azure", "gcp", "google cloud", "terraform", "ansible", "jenkins", "github actions", "ci/cd", "linux", "nginx"]],
  ["Data & AI", ["pandas", "numpy", "scikit-learn", "tensorflow", "pytorch", "keras", "opencv", "nlp", "langchain", "hugging face"]],
  ["Tools", ["git", "github", "gitlab", "bitbucket", "jira", "figma", "postman", "swagger", "jest", "vitest", "mocha", "chai", "cypress", "playwright", "selenium", "junit", "pytest", "vite", "webpack", "babel", "eslint", "prettier", "npm", "pnpm", "yarn"]],
];

export function escapeHtml(str) {
  if (str === null || str === undefined) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function safeUrl(url) {
  if (!url || typeof url !== "string") return null;
  const trimmed = url.trim();
  if (/^(https?:\/\/|mailto:)/i.test(trimmed)) return trimmed;
  return null;
}

function safeTelHref(phone) {
  if (!phone || typeof phone !== "string") return "";
  const trimmed = phone.trim();
  const hasPlus = trimmed.startsWith("+");
  const digits = trimmed.replace(/\D/g, "");
  if (digits.length < 7) return "";
  return `tel:${hasPlus ? "+" : ""}${digits}`;
}

function formatDateRange(start, end) {
  const s = (start || "").trim();
  const e = (end || "").trim();
  if (s && e) return `${s} - ${e}`;
  if (s) return `${s} - Present`;
  if (e) return e;
  return "";
}

function getInitials(name) {
  if (!name || typeof name !== "string") return "P";
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "P";
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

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

function buildHeroTeaser(about) {
  const clean = (about || "").trim();
  if (!clean) return "";
  if (clean.length <= 220) return escapeHtml(clean);
  const slice = clean.slice(0, 220);
  const lastPeriod = Math.max(slice.lastIndexOf(". "), slice.lastIndexOf("! "), slice.lastIndexOf("? "));
  const truncated = lastPeriod > 80 ? slice.slice(0, lastPeriod + 1) : `${slice.trim()}...`;
  return escapeHtml(truncated);
}

function groupSkills(escapedSkills) {
  if (!escapedSkills.length) return [];
  const buckets = new Map();
  for (const [cat] of SKILL_CATEGORY_RULES) buckets.set(cat, []);
  buckets.set("Other", []);

  for (const skill of escapedSkills) {
    const lower = skill.toLowerCase();
    let matched = false;
    for (const [cat, list] of SKILL_CATEGORY_RULES) {
      if (list.some((k) => lower === k || lower.startsWith(`${k} (`))) {
        buckets.get(cat).push(skill);
        matched = true;
        break;
      }
    }
    if (!matched) buckets.get("Other").push(skill);
  }

  const nonEmpty = [];
  for (const [name, items] of buckets.entries()) {
    if (items.length > 0) nonEmpty.push({ name, items });
  }

  if (nonEmpty.length === 1 && nonEmpty[0].name === "Other") {
    return [{ name: "Skills", items: nonEmpty[0].items }];
  }
  return nonEmpty;
}

/**
 * Builds a sanitised, pre-escaped view model from a parsed profile
 * and renders it using the portfolio template.
 */
export function generatePortfolio(profile = {}) {
  const rawName = (profile.name || "").trim();
  const hasName = rawName.length > 0;

  const contactRaw = profile.contact || {};
  const emailUrl = contactRaw.email ? safeUrl(`mailto:${contactRaw.email.replace(/^mailto:/i, "")}`) : null;
  const contact = {
    email: contactRaw.email ? escapeHtml(contactRaw.email.trim()) : "",
    emailHref: emailUrl ? escapeHtml(emailUrl) : "",
    phone: contactRaw.phone ? escapeHtml(contactRaw.phone.trim()) : "",
    phoneHref: safeTelHref(contactRaw.phone),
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
  const skillGroups = groupSkills(skills);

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

  const sections = [];
  if (about) sections.push({ id: "about", label: "About" });
  if (projects.length > 0) sections.push({ id: "projects", label: "Projects" });
  if (experience.length > 0) sections.push({ id: "experience", label: "Experience" });
  if (skills.length > 0) sections.push({ id: "skills", label: "Skills" });
  if (education.length > 0 || certifications.length > 0) sections.push({ id: "education", label: "Education" });

  const vm = {
    title: hasName ? `${escapeHtml(rawName)} | Portfolio` : "Portfolio",
    hasName,
    name: escapeHtml(rawName),
    initials: escapeHtml(getInitials(rawName)),
    headline: escapeHtml((profile.headline || "").trim()),
    about: escapeHtml(about),
    heroTeaser: buildHeroTeaser(about),
    sections,
    experience,
    projects,
    skills,
    skillGroups,
    education,
    certifications,
    contact,
    hasContact,
    images: resolveImages({}),
    year: new Date().getFullYear(),
  };

  return render(vm);
}

export async function savePortfolio(id, html) {
  const dir = path.join(GENERATED_DIR, id);
  await fs.mkdir(dir, { recursive: true });
  const filePath = path.join(dir, "index.html");
  await fs.writeFile(filePath, html, "utf-8");
  return filePath;
}

export async function saveProfile(id, profile) {
  const dir = path.join(GENERATED_DIR, id);
  await fs.mkdir(dir, { recursive: true });
  const filePath = path.join(dir, "profile.json");
  await fs.writeFile(filePath, JSON.stringify(profile, null, 2), "utf-8");
  return filePath;
}
