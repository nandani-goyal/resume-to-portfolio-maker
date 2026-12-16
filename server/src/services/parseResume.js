import { AppError } from "./pdfExtract.js";
import { parseWithGemini, GeminiError } from "./geminiParser.js";
import { parseWithRules } from "./fallbackParser.js";
import { verifyProfile } from "./verify.js";

/**
 * Orchestrates two-tier resume parsing (Tier 1: Gemini, Tier 2: Rule-based fallback).
 *
 * @param {{ text: string, pdfBuffer: Buffer, links: Array<{ page: number, url: string, label: string }> }} input
 * @returns {Promise<{ profile: object, parsedBy: "gemini" | "fallback", warnings: string[] }>}
 */
export async function parseResume({ text = "", pdfBuffer = null, links = [] }) {
  const warnings = [];
  const hasKey = Boolean((process.env.GEMINI_API_KEY || "").trim());
  const isShortText = text.trim().length < 100;

  let profile = null;
  let parsedBy = "fallback";
  let geminiUsable = false;

  if (!hasKey) {
    warnings.push("Basic extraction used (no API key)");
  } else {
    try {
      const rawProfile = await parseWithGemini({ text, pdfBuffer, links });
      const verified = verifyProfile(rawProfile, text, links);
      profile = verified.profile;
      warnings.push(...verified.warnings);
      parsedBy = "gemini";
      geminiUsable = true;
    } catch (err) {
      if (err instanceof GeminiError) {
        console.warn(`Gemini parser failed (${err.reason}): ${err.message}`);
      } else {
        console.warn("Gemini parser failed:", err?.message || err);
      }
      warnings.push("AI parsing unavailable, basic extraction used");
    }
  }

  if (!geminiUsable) {
    if (isShortText) {
      throw new AppError(
        "This looks like a scanned or image-only PDF. Please upload a text-based PDF.",
        422
      );
    }
    profile = parseWithRules(text, links);
    parsedBy = "fallback";
  }

  // "Not a resume" check (when Gemini parsed it; fallback placeholder is empty until Step 4)
  if (parsedBy === "gemini") {
    const hasContent =
      Boolean(profile.name) ||
      profile.education.length > 0 ||
      profile.experience.length > 0 ||
      profile.skills.length > 0 ||
      profile.projects.length > 0;

    if (!hasContent) {
      throw new AppError("This doesn't look like a resume.", 422);
    }
  }

  return { profile, parsedBy, warnings };
}
