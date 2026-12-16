const CANONICAL_SKILLS = [
  "JavaScript", "TypeScript", "Python", "Java", "C", "C++", "C#", "Go", "Rust", "Ruby", "PHP", "Swift", "Kotlin", "Scala", "R", "Dart",
  "HTML", "HTML5", "CSS", "CSS3", "Sass", "SCSS", "Tailwind CSS", "Bootstrap", "Material UI", "Chakra UI",
  "React", "React.js", "Next.js", "Vue.js", "Nuxt.js", "Angular", "Svelte", "Redux", "Zustand", "React Query",
  "Node.js", "Express", "Express.js", "NestJS", "Fastify", "Django", "Flask", "FastAPI", "Spring Boot", "ASP.NET", "Ruby on Rails", "Laravel",
  "GraphQL", "REST API", "RESTful APIs", "gRPC", "WebSockets", "Socket.io",
  "SQL", "PostgreSQL", "MySQL", "SQLite", "MongoDB", "Redis", "Firebase", "Supabase", "DynamoDB", "Cassandra", "Elasticsearch", "Prisma", "Mongoose",
  "Docker", "Kubernetes", "AWS", "Azure", "GCP", "Google Cloud", "Terraform", "Ansible", "Jenkins", "GitHub Actions", "CI/CD", "Linux", "Nginx",
  "Git", "GitHub", "GitLab", "Bitbucket", "Jira", "Figma", "Postman", "Swagger",
  "Jest", "Vitest", "Mocha", "Chai", "Cypress", "Playwright", "Selenium", "JUnit", "PyTest",
  "Pandas", "NumPy", "Scikit-learn", "TensorFlow", "PyTorch", "Keras", "OpenCV", "NLP", "LangChain", "Hugging Face",
  "Vite", "Webpack", "Babel", "ESLint", "Prettier", "npm", "pnpm", "Yarn",
  "Agile", "Scrum", "Microservices", "System Design", "Data Structures", "Algorithms", "OOP"
];

export const SKILLS_MAP = new Map(
  CANONICAL_SKILLS.map((s) => [s.toLowerCase(), s])
);

/**
 * Parses skill lines into a deduplicated, canonically cased array (max 40).
 */
export function extractSkills(lines) {
  const seen = new Set();
  const result = [];

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;

    // Strip category prefix like "Languages: Python, JS"
    const withoutCategory = line.replace(/^[a-zA-Z\s&/]+:\s*/, "");
    const tokens = withoutCategory
      .split(/[,|•·;]+/)
      .map((t) => t.replace(/^-\s*/, "").trim())
      .filter(Boolean);

    for (const token of tokens) {
      const lower = token.toLowerCase();
      const canonical = SKILLS_MAP.get(lower);
      if (canonical) {
        if (!seen.has(canonical.toLowerCase())) {
          seen.add(canonical.toLowerCase());
          result.push(canonical);
        }
      } else if (token.split(/\s+/).length <= 3 && token.length <= 30) {
        if (!seen.has(lower)) {
          seen.add(lower);
          result.push(token);
        }
      }
      if (result.length >= 40) return result;
    }
  }

  return result;
}
