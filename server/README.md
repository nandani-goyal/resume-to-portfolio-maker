# Resume to Portfolio — Server

Express backend for extracting, parsing, and generating static portfolio sites from PDF resumes.

## Running the Server

```bash
cd server
npm install
npm run dev
```

The server starts on `http://localhost:5000` (configured via `server/.env`).

## Environment Variables (`server/.env`)

- `PORT` — Server port (default: `5000`)
- `GEMINI_API_KEY` — Optional Gemini API key (leave empty to use the built-in fallback parser)
- `GEMINI_MODEL` — Gemini model name (default: `gemini-2.5-flash`)
