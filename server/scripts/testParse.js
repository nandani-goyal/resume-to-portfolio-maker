import dotenv from "dotenv";
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import { extractText } from "../src/services/pdfExtract.js";
import { extractLinks } from "../src/services/pdfLinks.js";
import { parseResume } from "../src/services/parseResume.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, "../.env") });

const pdfPath = process.argv[2];
if (!pdfPath) {
  console.error("Usage: node scripts/testParse.js <path-to-pdf>");
  process.exit(1);
}

try {
  const absPath = path.resolve(pdfPath);
  const buffer = await fs.readFile(absPath);

  const [{ text, pages }, links] = await Promise.all([
    extractText(buffer),
    extractLinks(buffer),
  ]);

  console.log(`\nPages: ${pages} | Text length: ${text.length}`);
  console.log("\n--- Links Found (raw -> cleaned) ---");
  if (links.length === 0) {
    console.log("(none)");
  } else {
    for (const l of links) {
      console.log(`[p${l.page}] "${l.label}"`);
      console.log(`  raw:     ${l.rawUrl}`);
      console.log(`  cleaned: ${l.url}`);
    }
  }

  const { profile, parsedBy, warnings } = await parseResume({
    text,
    pdfBuffer: buffer,
    links,
  });

  console.log(`\n--- Parsed By: ${parsedBy} ---`);
  if (warnings.length > 0) {
    console.log("Warnings:", warnings);
  }
  console.log("\n--- Profile JSON ---");
  console.log(JSON.stringify(profile, null, 2));
} catch (err) {
  console.error("Error:", err.message);
  process.exit(1);
}
