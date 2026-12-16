import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import multer from "multer";
import fs from "fs/promises";
import path from "path";
import uploadRouter from "./routes/upload.js";
import portfolioRouter from "./routes/portfolio.js";
import { AppError } from "./services/pdfExtract.js";
import { GENERATED_DIR } from "./services/generator.js";

const app = express();
const PORT = process.env.PORT || 5000;
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || "http://localhost:5173";
const MAX_AGE_MS = 24 * 60 * 60 * 1000; // 24 hours

// Process-level hardening
process.on("unhandledRejection", (reason) => {
  console.error("Unhandled Rejection:", reason);
});
process.on("uncaughtException", (err) => {
  console.error("Uncaught Exception:", err);
});

// Security headers & CORS
app.use(helmet());
app.use(cors({ origin: CLIENT_ORIGIN }));
app.use(express.json());

// Rate limit on /api/upload
const uploadLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many upload requests. Please try again later." },
});
app.use("/api/upload", uploadLimiter);

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

// Routes
app.use("/api", uploadRouter);
app.use("/", portfolioRouter);

// 404 JSON handler for unknown /api routes
app.use("/api", (req, res) => {
  res.status(404).json({ error: "API endpoint not found." });
});

// Central error-handling middleware
app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    if (err.code === "LIMIT_FILE_SIZE") {
      return res.status(413).json({ error: "File too large. Maximum size is 5 MB." });
    }
    if (err.code === "LIMIT_UNEXPECTED_FILE") {
      return res.status(400).json({ error: "Unexpected file field. Use field name 'resume'." });
    }
    return res.status(400).json({ error: err.message });
  }

  if (err instanceof AppError) {
    return res.status(err.statusCode).json({ error: err.message });
  }

  console.error("Unhandled error:", err?.message || err);
  return res.status(500).json({ error: "Internal server error." });
});

/**
 * Deletes generated portfolio directories older than 24 hours.
 */
async function cleanupOldPortfolios() {
  try {
    await fs.mkdir(GENERATED_DIR, { recursive: true });
    const entries = await fs.readdir(GENERATED_DIR, { withFileTypes: true });
    const now = Date.now();

    for (const entry of entries) {
      if (!entry.isDirectory()) continue;
      const dirPath = path.join(GENERATED_DIR, entry.name);
      const stat = await fs.stat(dirPath);
      if (now - stat.mtimeMs > MAX_AGE_MS) {
        await fs.rm(dirPath, { recursive: true, force: true });
      }
    }
  } catch (err) {
    console.warn("Cleanup error:", err?.message || err);
  }
}

cleanupOldPortfolios();
setInterval(cleanupOldPortfolios, 60 * 60 * 1000); // Hourly

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
