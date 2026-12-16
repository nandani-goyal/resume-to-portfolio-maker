import { Router } from "express";
import multer from "multer";
import path from "path";
import { AppError, extractText } from "../services/pdfExtract.js";

const router = Router();

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB

// Store uploaded file in memory so we can inspect magic bytes and parse directly
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_FILE_SIZE },
});

/**
 * Validates that the uploaded file is a genuine PDF:
 * - File is present
 * - Extension is .pdf
 * - MIME type is application/pdf
 * - First 4 bytes match "%PDF" magic header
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
 * Step 1: Extracts text from the uploaded PDF and returns a preview.
 */
router.post("/upload", upload.single("resume"), async (req, res, next) => {
  try {
    validatePdfFile(req.file);

    const { text, pages } = await extractText(req.file.buffer);

    res.json({
      textLength: text.length,
      pages,
      preview: text.slice(0, 500),
    });
  } catch (err) {
    next(err);
  }
});

export default router;
