import { z } from "zod";

/**
 * Helper for optional nullable string fields.
 */
const optStr = z.string().trim().optional().nullable();

/**
 * Education entry schema.
 */
export const educationSchema = z.object({
  institution: optStr,
  degree: optStr,
  field: optStr,
  startYear: optStr,
  endYear: optStr,
  grade: optStr,
});

/**
 * Work experience entry schema.
 */
export const experienceSchema = z.object({
  role: optStr,
  company: optStr,
  location: optStr,
  start: optStr,
  end: optStr,
  description: z.array(z.string().trim()).default([]),
});

/**
 * Project entry schema.
 */
export const projectSchema = z.object({
  title: optStr,
  description: optStr,
  techStack: z.array(z.string().trim()).default([]),
  links: z.array(z.string().trim()).default([]),
});

/**
 * Certification entry schema (object with optional link, or plain string).
 */
export const certificationSchema = z.union([
  z.object({
    title: optStr,
    issuer: optStr,
    year: optStr,
    link: optStr,
  }),
  z.string().trim(),
]);

/**
 * Contact information schema.
 */
export const contactSchema = z
  .object({
    email: optStr,
    phone: optStr,
    location: optStr,
    linkedin: optStr,
    github: optStr,
    website: optStr,
  })
  .default({});

/**
 * Main profile schema used across Gemini, fallback parser, and HTML generator.
 */
export const profileSchema = z.object({
  name: optStr,
  headline: optStr,
  about: optStr,
  aboutSource: z.enum(["resume", "generated"]).optional().nullable(),
  education: z.array(educationSchema).default([]),
  experience: z.array(experienceSchema).default([]),
  skills: z.array(z.string().trim()).default([]),
  projects: z.array(projectSchema).default([]),
  certifications: z.array(certificationSchema).default([]),
  contact: contactSchema,
});

/**
 * Returns a clean, empty profile matching profileSchema.
 */
export function emptyProfile() {
  return {
    name: null,
    headline: null,
    about: null,
    aboutSource: null,
    education: [],
    experience: [],
    skills: [],
    projects: [],
    certifications: [],
    contact: {
      email: null,
      phone: null,
      location: null,
      linkedin: null,
      github: null,
      website: null,
    },
  };
}
