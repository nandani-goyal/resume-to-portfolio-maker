import fs from "fs/promises";
import path from "path";
import { extractText } from "../src/services/pdfExtract.js";
import { extractLinks } from "../src/services/pdfLinks.js";
import { parseWithRules } from "../src/services/fallbackParser.js";

const pdfPath = process.argv[2];
if (!pdfPath) {
  console.error("Usage: node scripts/testFallback.js <path-to-pdf>");
  process.exit(1);
}

const absPath = path.resolve(pdfPath);
const buffer = await fs.readFile(absPath);

const [{ text, pages }, links] = await Promise.all([
  extractText(buffer),
  extractLinks(buffer),
]);

console.log(`Pages: ${pages} | Text length: ${text.length} | Links: ${links.length}`);
const profile = parseWithRules(text, links);
console.log(JSON.stringify(profile, null, 2));
