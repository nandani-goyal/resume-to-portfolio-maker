import dotenv from "dotenv";
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import { extractText } from "../src/services/pdfExtract.js";
import { extractLinks } from "../src/services/pdfLinks.js";
import { parseResume } from "../src/services/parseResume.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, "../.env") });

const SAMPLES_DIR = path.resolve(__dirname, "../../samples");

async function run() {
  let files = [];
  try {
    const entries = await fs.readdir(SAMPLES_DIR);
    files = entries.filter((f) => f.toLowerCase().endsWith(".pdf"));
  } catch {
    console.log("No samples directory found.");
    return;
  }

  if (files.length === 0) {
    console.log("No PDF files found in /samples.");
    return;
  }

  const results = [];
  for (const file of files) {
    const start = Date.now();
    try {
      const buffer = await fs.readFile(path.join(SAMPLES_DIR, file));
      const [{ text }, links] = await Promise.all([
        extractText(buffer),
        extractLinks(buffer),
      ]);
      const { profile, parsedBy } = await parseResume({ text, pdfBuffer: buffer, links });

      const sectionsFound = [
        profile.about ? "about" : null,
        profile.experience.length ? "experience" : null,
        profile.projects.length ? "projects" : null,
        profile.skills.length ? "skills" : null,
        profile.education.length ? "education" : null,
        profile.certifications.length ? "certifications" : null,
      ].filter(Boolean);

      results.push({
        file,
        status: "PASS",
        parsedBy,
        sections: sectionsFound.join(", ") || "(none)",
        links: links.length,
        ms: Date.now() - start,
      });
    } catch (err) {
      results.push({
        file,
        status: "FAIL",
        parsedBy: "-",
        sections: err.message,
        links: 0,
        ms: Date.now() - start,
      });
    }
  }

  console.table(results);
}

run();
