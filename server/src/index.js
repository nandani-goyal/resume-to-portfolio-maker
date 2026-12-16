import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import multer from "multer";
import uploadRouter from "./routes/upload.js";
import { AppError } from "./services/pdfExtract.js";

const app = express();
const PORT = process.env.PORT || 5000;

// Security headers & CORS
app.use(helmet());
app.use(cors());
app.use(express.json());

// Rate limit on /api/upload (e.g. 20 requests per 15 minutes per IP)
const uploadLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many upload requests. Please try again later." },
});

app.use("/api/upload", uploadLimiter);

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

// Upload route
app.use("/api", uploadRouter);

// Central error-handling middleware
app.use((err, req, res, next) => {
  // Handle Multer file size / upload errors cleanly
  if (err instanceof multer.MulterError) {
    if (err.code === "LIMIT_FILE_SIZE") {
      return res.status(413).json({ error: "File too large. Maximum size is 5 MB." });
    }
    return res.status(400).json({ error: err.message });
  }

  // Handle known application errors
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({ error: err.message });
  }

  // Unexpected errors
  console.error("Unhandled error:", err);
  return res.status(500).json({ error: "Internal server error." });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
