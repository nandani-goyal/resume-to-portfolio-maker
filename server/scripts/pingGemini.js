import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, "../.env") });

const apiKey = (process.env.GEMINI_API_KEY || "").trim();
const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";

console.log("GEMINI_API_KEY set:", Boolean(apiKey));
console.log("Model:", model);

if (!apiKey) {
  console.error("No GEMINI_API_KEY found in server/.env");
  process.exit(1);
}

const ai = new GoogleGenAI({ apiKey });
const start = Date.now();

try {
  const response = await ai.models.generateContent({
    model,
    contents: 'Return JSON: {"ok": true}',
    config: {
      responseMimeType: "application/json",
    },
  });
  const elapsed = Date.now() - start;
  console.log(`Success in ${elapsed} ms`);
  console.log("Response:", response.text);
} catch (err) {
  const elapsed = Date.now() - start;
  console.error(`Failed after ${elapsed} ms`);
  console.error("Status:", err?.status || err?.statusCode || "unknown");
  console.error("Message:", err?.message || err);
  console.error("Stack:", err?.stack);
  process.exit(1);
}
