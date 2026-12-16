import nlp from "compromise";
import { extractDateRange } from "./dates.js";

const BULLET_RE = /^[•\-*–—]\s+/;

const DEGREE_RE = /\b(B\.?Tech|B\.?E\.?|B\.?Sc|M\.?Tech|M\.?Sc|MBA|BCA|MCA|Ph\.?D|Bachelor|Master|Diploma|Class\s*XII|Class\s*X|12th|10th|Intermediate)\b/i;
const INST_RE = /\b(University|Institute|College|School|IIIT|IIT|NIT|Academy|Polytechnic)\b/i;
const GRADE_RE = /(?:CGPA|GPA|Percentage|Score)[:\s]*([0-9]+(?:\.[0-9]+)?(?:\s*\/\s*[0-9]+|%)?)/i;

/**
 * Parses Experience section lines into structured entries.
 */
export function extractExperience(lines) {
  const entries = [];
  let current = null;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;

    if (BULLET_RE.test(line)) {
      if (current) {
        current.description.push(line.replace(BULLET_RE, "").trim());
      }
      continue;
    }

    const dateInfo = extractDateRange(line);
    if (dateInfo) {
      if (current) entries.push(current);

      let role = "";
      let company = "";
      const textPart = dateInfo.rest || (i > 0 && !BULLET_RE.test(lines[i - 1]) ? lines[i - 1].trim() : "");

      if (textPart.includes("|")) {
        [role, company] = textPart.split("|").map((s) => s.trim());
      } else if (/\s+at\s+/i.test(textPart)) {
        [role, company] = textPart.split(/\s+at\s+/i).map((s) => s.trim());
      } else if (textPart.includes(",")) {
        [role, company] = textPart.split(",").map((s) => s.trim());
      } else {
        const orgs = nlp(textPart).organizations().out("array");
        if (orgs.length > 0) {
          company = orgs[0];
          role = textPart.replace(company, "").replace(/^[\s,|\-]+|[\s,|\-]+$/g, "").trim();
        } else {
          role = textPart;
        }
      }

      current = {
        role: role || null,
        company: company || null,
        location: null,
        start: dateInfo.start,
        end: dateInfo.end,
        description: [],
      };
    } else if (current && !current.company) {
      current.company = line;
    } else if (!current && line.length < 80) {
      current = {
        role: line,
        company: null,
        location: null,
        start: null,
        end: null,
        description: [],
      };
    }
  }

  if (current) entries.push(current);
  return entries.filter((e) => e.role || e.company);
}

/**
 * Parses Education section lines into structured entries.
 */
export function extractEducation(lines) {
  const entries = [];
  let current = null;

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      if (current) {
        entries.push(current);
        current = null;
      }
      continue;
    }

    const hasInst = INST_RE.test(line);
    const hasDegree = DEGREE_RE.test(line);

    if (hasInst || (hasDegree && !current)) {
      if (current) entries.push(current);
      current = {
        institution: hasInst ? line.replace(GRADE_RE, "").trim() : null,
        degree: hasDegree ? (line.match(DEGREE_RE)?.[0] || null) : null,
        field: null,
        startYear: null,
        endYear: null,
        grade: null,
      };
    } else if (current) {
      if (hasDegree && !current.degree) {
        current.degree = line.match(DEGREE_RE)?.[0] || line;
      }
    }

    if (current) {
      const dateInfo = extractDateRange(line);
      if (dateInfo) {
        current.startYear = dateInfo.start;
        current.endYear = dateInfo.end;
      } else {
        const yearMatch = line.match(/\b(19\d{2}|20\d{2})\b/);
        if (yearMatch && !current.endYear) {
          current.endYear = yearMatch[1];
        }
      }

      const gradeMatch = line.match(GRADE_RE);
      if (gradeMatch && !current.grade) {
        current.grade = gradeMatch[1].trim();
      }
    }
  }

  if (current) entries.push(current);
  return entries.filter((e) => e.institution || e.degree);
}

/**
 * Parses Projects section lines and matches PDF links by label/context.
 */
export function extractProjects(lines, otherLinks = []) {
  const entries = [];
  let current = null;

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;

    if (BULLET_RE.test(line)) {
      if (current) {
        const clean = line.replace(BULLET_RE, "").trim();
        if (/^(?:Tech(?:\s*Stack)?|Technologies|Built\s+with)\s*:/i.test(clean)) {
          const stack = clean.split(":")[1] || "";
          current.techStack.push(...stack.split(/[,|]+/).map((s) => s.trim()).filter(Boolean));
        } else {
          current.description = current.description ? `${current.description} ${clean}` : clean;
        }
      }
      continue;
    }

    if (/^(?:Tech(?:\s*Stack)?|Technologies|Built\s+with)\s*:/i.test(line)) {
      if (current) {
        const stack = line.split(":")[1] || "";
        current.techStack.push(...stack.split(/[,|]+/).map((s) => s.trim()).filter(Boolean));
      }
      continue;
    }

    // New project title line
    if (current) entries.push(current);
    let title = line;
    const techStack = [];

    // Extract tech stack in parentheses or after pipe if present
    const pipeIdx = line.indexOf("|");
    if (pipeIdx !== -1) {
      title = line.slice(0, pipeIdx).trim();
      const rest = line.slice(pipeIdx + 1).trim();
      if (rest && !/live\s*demo|source|github/i.test(rest)) {
        techStack.push(...rest.split(/[,]+/).map((s) => s.trim()).filter(Boolean));
      }
    }

    current = {
      title: title.replace(/\(\s*(?:Source\s*Code|Live\s*Demo|Case\s*Study)[^)]*\)/gi, "").trim(),
      description: null,
      techStack,
      links: [],
      _rawBlock: line.toLowerCase(),
    };
  }

  if (current) entries.push(current);

  // Match otherLinks to projects by title or label context
  for (const proj of entries) {
    const titleLower = (proj.title || "").toLowerCase();
    for (const link of otherLinks) {
      const labelLower = (link.label || "").toLowerCase();
      if (
        (titleLower && labelLower.includes(titleLower.split(/[\s—-]+/)[0])) ||
        (labelLower && proj._rawBlock.includes(labelLower))
      ) {
        if (!proj.links.includes(link.url)) {
          proj.links.push(link.url);
        }
      }
    }
    delete proj._rawBlock;
  }

  return entries.filter((p) => p.title);
}

/**
 * Parses Certifications / Achievements lines.
 */
export function extractCertifications(lines, otherLinks = []) {
  const certs = [];
  for (const rawLine of lines) {
    const line = rawLine.replace(BULLET_RE, "").trim();
    if (!line) continue;

    const yearMatch = line.match(/\b(19\d{2}|20\d{2})\b/);
    const year = yearMatch ? yearMatch[1] : null;
    const withoutYear = year ? line.replace(year, "").replace(/[,()\s]+$/, "").trim() : line;

    let title = withoutYear;
    let issuer = null;
    if (withoutYear.includes(" - ")) {
      [title, issuer] = withoutYear.split(" - ").map((s) => s.trim());
    }

    const matchedLink = otherLinks.find((l) =>
      l.label && title.toLowerCase().includes(l.label.toLowerCase())
    );

    certs.push({
      title,
      issuer: issuer || null,
      year,
      link: matchedLink ? matchedLink.url : null,
    });
  }
  return certs;
}
