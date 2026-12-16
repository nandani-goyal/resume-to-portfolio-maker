import { Router } from "express";
import fs from "fs/promises";
import path from "path";
import { validate as isUuid } from "uuid";
import { GENERATED_DIR } from "../services/generator.js";

const router = Router();

/**
 * GET /portfolio/:id
 * Serves the generated static HTML portfolio with relaxed CSP for inline styles/scripts
 * and frame-ancestors allowing the React client origin.
 */
router.get("/portfolio/:id", async (req, res) => {
  const { id } = req.params;
  if (!isUuid(id)) {
    return res.status(404).send("<h1>404 - Portfolio Not Found</h1>");
  }

  const filePath = path.join(GENERATED_DIR, id, "index.html");
  try {
    await fs.access(filePath);
  } catch {
    return res.status(404).send("<h1>404 - Portfolio Not Found</h1>");
  }

  const clientOrigin = process.env.CLIENT_ORIGIN || "http://localhost:5173";
  res.removeHeader("X-Frame-Options");
  res.setHeader(
    "Content-Security-Policy",
    `default-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; script-src 'unsafe-inline'; img-src 'self' data:; frame-ancestors 'self' ${clientOrigin}`
  );

  return res.sendFile(filePath);
});

/**
 * GET /api/portfolio/:id
 * Returns the saved profile.json for a generated portfolio.
 */
router.get("/api/portfolio/:id", async (req, res) => {
  const { id } = req.params;
  if (!isUuid(id)) {
    return res.status(404).json({ error: "Portfolio not found." });
  }

  const filePath = path.join(GENERATED_DIR, id, "profile.json");
  try {
    const raw = await fs.readFile(filePath, "utf-8");
    return res.json(JSON.parse(raw));
  } catch {
    return res.status(404).json({ error: "Portfolio not found." });
  }
});

/**
 * GET /api/portfolio/:id/download
 * Downloads the generated index.html as portfolio.html.
 */
router.get("/api/portfolio/:id/download", async (req, res) => {
  const { id } = req.params;
  if (!isUuid(id)) {
    return res.status(404).json({ error: "Portfolio not found." });
  }

  const filePath = path.join(GENERATED_DIR, id, "index.html");
  try {
    await fs.access(filePath);
  } catch {
    return res.status(404).json({ error: "Portfolio not found." });
  }

  return res.download(filePath, "portfolio.html");
});

export default router;
