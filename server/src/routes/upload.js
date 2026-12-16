import { Router } from "express";
import multer from "multer";
import path from "path";
import { v4 as uuidv4 } from "uuid";
import { AppError, extractText } from "../services/pdfExtract.js";
import { extractLinks } from "../services/pdfLinks.js";
import { parseResume } from "../services/parseResume.js";
import { generatePortfolio, savePortfolio, saveProfile } from "../services/generator.js";

const router = Router();

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_FILE_SIZE },
});

/**
 * Validates that the uploaded file is a genuine PDF.
 */
function validatePdfFile(file) {
  if (!file) {
    throw new AppError("No file uploaded. Please attach a PDF under field 'resume'.", 400);
  }

  const ext = path.extname(file.originalname || "").toLowerCase();
  if (ext !== ".pdf") {
    throw new AppError("Only .pdf files are allowed.", 400);
  }

  if (file.mimetype !== "application/pdf") {
    throw new AppError("Invalid MIME type. Expected application/pdf.", 400);
  }

  const header = file.buffer.subarray(0, 4).toString("ascii");
  if (header !== "%PDF") {
    throw new AppError("Invalid file content. File does not start with %PDF.", 400);
  }
}

/**
 * POST /api/upload
 * Extracts text + hyperlinks, parses profile, generates & saves static portfolio.
 */
router.post("/upload", upload.single("resume"), async (req, res, next) => {
  // 90s request/socket timeout for upload + AI parsing
  req.setTimeout(90_000);
  res.setTimeout(90_000);

  try {
    validatePdfFile(req.file);

    const [{ text }, links] = await Promise.all([
      extractText(req.file.buffer),
      extractLinks(req.file.buffer),
    ]);

    const { profile, parsedBy, warnings } = await parseResume({
      text,
      pdfBuffer: req.file.buffer,
      links,
    });

    const id = uuidv4();
    const html = generatePortfolio(profile);
    await Promise.all([savePortfolio(id, html), saveProfile(id, profile)]);

    res.json({
      id,
      profile,
      parsedBy,
      warnings,
      portfolioUrl: `/portfolio/${id}`,
    });
  } catch (err) {
    next(err);
  }
});

export default router;
