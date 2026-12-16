const SECTION_MAP = {
  summary: "about",
  about: "about",
  "about me": "about",
  profile: "about",
  objective: "about",
  "career objective": "about",
  education: "education",
  academics: "education",
  "academic background": "education",
  experience: "experience",
  "work experience": "experience",
  internships: "experience",
  "professional experience": "experience",
  employment: "experience",
  skills: "skills",
  "technical skills": "skills",
  "core competencies": "skills",
  "tech stack": "skills",
  projects: "projects",
  "academic projects": "projects",
  "personal projects": "projects",
  certifications: "certifications",
  certificates: "certifications",
  courses: "certifications",
  licenses: "certifications",
  achievements: "certifications",
  awards: "certifications",
  honors: "certifications",
  accomplishments: "certifications",
  extracurricular: "certifications",
};

/**
 * Checks if a line is a section heading:
 * <= 4 words, alphabetic, UPPERCASE or Title Case, and in SECTION_MAP.
 */
function detectHeading(line) {
  const cleaned = line.replace(/[:\-–—]+$/, "").trim();
  if (!cleaned) return null;
  const words = cleaned.split(/\s+/);
  if (words.length > 4) return null;
  if (!/^[a-zA-Z\s]+$/.test(cleaned)) return null;

  const isUpper = cleaned === cleaned.toUpperCase();
  const isTitle = words.every((w) => /^[A-Z][a-z]*$/.test(w));
  if (!isUpper && !isTitle) return null;

  return SECTION_MAP[cleaned.toLowerCase()] || null;
}

/**
 * Splits resume lines into a header block (before first heading) and named sections.
 */
export function splitSections(lines) {
  const header = [];
  const sections = {
    about: [],
    education: [],
    experience: [],
    skills: [],
    projects: [],
    certifications: [],
  };

  let current = null;

  for (const line of lines) {
    const heading = detectHeading(line);
    if (heading) {
      current = heading;
      continue;
    }
    if (current === null) {
      header.push(line);
    } else {
      sections[current].push(line);
    }
  }

  return { header, sections };
}
