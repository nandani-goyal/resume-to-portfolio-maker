import pdfParse from "pdf-parse/lib/pdf-parse.js";

/**
 * Custom error class with HTTP status code for clean API error responses.
 */
export class AppError extends Error {
  constructor(message, statusCode = 400) {
    super(message);
    this.name = "AppError";
    this.statusCode = statusCode;
  }
}

/**
 * Normalises extracted PDF text:
 * - Replaces common typographic ligatures (fi, fl, ff, ffi, ffl)
 * - Unifies bullet characters to "-"
 * - Collapses repeated spaces/tabs while preserving line breaks
 * - Collapses excessive blank lines
 */
function normaliseText(raw) {
  if (!raw) return "";

  return raw
    // Fix common PDF ligatures
    .replace(/\uFB00/g, "ff")
    .replace(/\uFB01/g, "fi")
    .replace(/\uFB02/g, "fl")
    .replace(/\uFB03/g, "ffi")
    .replace(/\uFB04/g, "ffl")
    // Normalize line endings
    .replace(/\r\n?/g, "\n")
    // Unify common bullet symbols at start of lines or inline
    .replace(/^[\s]*[•●▪▫◦‣⁃∙–—*]+[\s]+/gm, "- ")
    // Collapse multiple spaces/tabs on the same line
    .replace(/[^\S\n]+/g, " ")
    // Trim trailing spaces on each line
    .replace(/ +\n/g, "\n")
    // Collapse 3+ consecutive newlines into 2
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/**
 * Extracts and normalises text from a PDF buffer.
 * Throws AppError for corrupt or password-protected PDFs.
 *
 * @param {Buffer} buffer
 * @returns {Promise<{ text: string, pages: number }>}
 */
export async function extractText(buffer) {
  if (!buffer || !Buffer.isBuffer(buffer) || buffer.length === 0) {
    throw new AppError("Uploaded file is empty.", 400);
  }

  try {
    const data = await pdfParse(buffer);
    const text = normaliseText(data.text || "");
    const pages = data.numpages || 0;
    return { text, pages };
  } catch (err) {
    const msg = (err?.message || "").toLowerCase();

    if (msg.includes("password") || msg.includes("encrypted")) {
      throw new AppError(
        "This PDF is password-protected or encrypted. Please upload an unlocked PDF.",
        400
      );
    }

    throw new AppError(
      "Could not read the PDF. The file may be corrupt or not a valid PDF.",
      400
    );
  }
}
