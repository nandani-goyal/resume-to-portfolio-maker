/**
 * Self-contained, responsive portfolio HTML template.
 * Receives a pre-escaped, sanitised view model (vm) from generator.js.
 * Never touches raw profile data.
 */
export function render(vm) {
  const navLinks = vm.sections
    .map((s) => `<a href="#${s.id}" class="nav-link">${s.label}</a>`)
    .join("");

  const quickLinks = [
    vm.contact.emailHref ? `<a href="${vm.contact.emailHref}" class="btn btn-primary">Email Me</a>` : "",
    vm.contact.linkedin ? `<a href="${vm.contact.linkedin}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">LinkedIn</a>` : "",
    vm.contact.github ? `<a href="${vm.contact.github}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">GitHub</a>` : "",
    vm.contact.website ? `<a href="${vm.contact.website}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">Website</a>` : "",
  ]
    .filter(Boolean)
    .join("");

  const aboutSection = vm.about
    ? `<section id="about" class="section">
        <h2>About</h2>
        <p class="about-text">${vm.about}</p>
      </section>`
    : "";

  const experienceSection =
    vm.experience.length > 0
      ? `<section id="experience" class="section">
          <h2>Experience</h2>
          <div class="timeline">
            ${vm.experience
              .map(
                (exp) => `
              <article class="card">
                <div class="card-header">
                  <div>
                    <h3>${exp.role || exp.company}</h3>
                    ${exp.role && exp.company ? `<p class="subtitle">${exp.company}${exp.location ? ` · ${exp.location}` : ""}</p>` : ""}
                  </div>
                  ${exp.dateRange ? `<span class="meta">${exp.dateRange}</span>` : ""}
                </div>
                ${
                  exp.bullets.length > 0
                    ? `<ul class="bullets">${exp.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>`
                    : ""
                }
              </article>`
              )
              .join("")}
          </div>
        </section>`
      : "";

  const projectsSection =
    vm.projects.length > 0
      ? `<section id="projects" class="section">
          <h2>Projects</h2>
          <div class="grid">
            ${vm.projects
              .map(
                (proj) => `
              <article class="card">
                <h3>${proj.title}</h3>
                ${proj.description ? `<p class="card-desc">${proj.description}</p>` : ""}
                ${
                  proj.techStack.length > 0
                    ? `<div class="tags">${proj.techStack.map((t) => `<span class="tag">${t}</span>`).join("")}</div>`
                    : ""
                }
                ${
                  proj.links.length > 0
                    ? `<div class="card-links">${proj.links
                        .map((l) => `<a href="${l.url}" target="_blank" rel="noopener noreferrer" class="text-link">${l.label} ↗</a>`)
                        .join("")}</div>`
                    : ""
                }
              </article>`
              )
              .join("")}
          </div>
        </section>`
      : "";

  const skillsSection =
    vm.skills.length > 0
      ? `<section id="skills" class="section">
          <h2>Skills</h2>
          <div class="tags skills-list">
            ${vm.skills.map((s) => `<span class="tag tag-lg">${s}</span>`).join("")}
          </div>
        </section>`
      : "";

  const educationSection =
    vm.education.length > 0
      ? `<section id="education" class="section">
          <h2>Education</h2>
          <div class="timeline">
            ${vm.education
              .map(
                (edu) => `
              <article class="card">
                <div class="card-header">
                  <div>
                    <h3>${edu.institution}</h3>
                    ${
                      edu.degree || edu.field
                        ? `<p class="subtitle">${[edu.degree, edu.field].filter(Boolean).join(" — ")}</p>`
                        : ""
                    }
                  </div>
                  ${edu.dateRange ? `<span class="meta">${edu.dateRange}</span>` : ""}
                </div>
                ${edu.grade ? `<p class="meta" style="margin-top:0.5rem;">Grade: ${edu.grade}</p>` : ""}
              </article>`
              )
              .join("")}
          </div>
        </section>`
      : "";

  const certificationsSection =
    vm.certifications.length > 0
      ? `<section id="certifications" class="section">
          <h2>Certifications</h2>
          <div class="grid">
            ${vm.certifications
              .map(
                (cert) => `
              <article class="card">
                <h3>${cert.title}</h3>
                ${cert.issuer || cert.year ? `<p class="subtitle">${[cert.issuer, cert.year].filter(Boolean).join(" · ")}</p>` : ""}
                ${cert.link ? `<div class="card-links"><a href="${cert.link}" target="_blank" rel="noopener noreferrer" class="text-link">View Credential ↗</a></div>` : ""}
              </article>`
              )
              .join("")}
          </div>
        </section>`
      : "";

  const contactSection = vm.hasContact
    ? `<section id="contact" class="section">
        <h2>Contact</h2>
        <div class="card contact-card">
          ${vm.contact.emailHref ? `<p><strong>Email:</strong> <a href="${vm.contact.emailHref}" class="text-link">${vm.contact.email}</a></p>` : ""}
          ${vm.contact.phone ? `<p><strong>Phone:</strong> ${vm.contact.phone}</p>` : ""}
          ${vm.contact.location ? `<p><strong>Location:</strong> ${vm.contact.location}</p>` : ""}
          ${vm.contact.linkedin ? `<p><strong>LinkedIn:</strong> <a href="${vm.contact.linkedin}" target="_blank" rel="noopener noreferrer" class="text-link">${vm.contact.linkedin}</a></p>` : ""}
          ${vm.contact.github ? `<p><strong>GitHub:</strong> <a href="${vm.contact.github}" target="_blank" rel="noopener noreferrer" class="text-link">${vm.contact.github}</a></p>` : ""}
          ${vm.contact.website ? `<p><strong>Website:</strong> <a href="${vm.contact.website}" target="_blank" rel="noopener noreferrer" class="text-link">${vm.contact.website}</a></p>` : ""}
        </div>
      </section>`
    : "";

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${vm.title}</title>
  <style>
    :root {
      --bg: #f8fafc;
      --surface: #ffffff;
      --text: #0f172a;
      --muted: #475569;
      --border: #e2e8f0;
      --accent: ${vm.accent};
      --accent-soft: ${vm.accentSoft};
    }
    @media (prefers-color-scheme: dark) {
      :root {
        --bg: #0b1120;
        --surface: #111827;
        --text: #f1f5f9;
        --muted: #94a3b8;
        --border: #1e293b;
      }
    }
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; }
    body {
      font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background: var(--bg);
      color: var(--text);
      line-height: 1.6;
      overflow-wrap: anywhere;
    }
    .container { max-width: 920px; margin: 0 auto; padding: 0 1.25rem; }
    header {
      position: sticky; top: 0; z-index: 20;
      background: var(--surface);
      border-bottom: 1px solid var(--border);
    }
    .nav-inner {
      display: flex; align-items: center; justify-content: space-between;
      height: 3.5rem;
    }
    .brand { font-weight: 700; font-size: 1rem; color: var(--text); text-decoration: none; }
    .nav-links { display: flex; gap: 1.25rem; }
    .nav-link { color: var(--muted); text-decoration: none; font-size: 0.9rem; font-weight: 500; }
    .nav-link:hover { color: var(--accent); }
    .menu-btn {
      display: none; background: none; border: 1px solid var(--border);
      color: var(--text); padding: 0.35rem 0.6rem; border-radius: 6px; cursor: pointer;
    }
    @media (max-width: 640px) {
      .menu-btn { display: inline-block; }
      .nav-links {
        display: none; flex-direction: column; position: absolute;
        top: 3.5rem; left: 0; right: 0; background: var(--surface);
        border-bottom: 1px solid var(--border); padding: 1rem 1.25rem; gap: 0.75rem;
      }
      .nav-links.open { display: flex; }
    }
    .hero { padding: 3.5rem 0 2.5rem; display: flex; align-items: center; gap: 1.5rem; flex-wrap: wrap; }
    .avatar {
      width: 4.5rem; height: 4.5rem; border-radius: 50%;
      background: var(--accent-soft); color: var(--accent);
      display: flex; align-items: center; justify-content: center;
      font-size: 1.5rem; font-weight: 700; flex-shrink: 0;
    }
    .hero-kicker { color: var(--accent); font-weight: 600; font-size: 0.95rem; margin-bottom: 0.25rem; }
    h1 { font-size: clamp(1.75rem, 4vw, 2.5rem); line-height: 1.2; margin-bottom: 0.4rem; }
    .headline { color: var(--muted); font-size: 1.05rem; margin-bottom: 1rem; }
    .hero-actions { display: flex; flex-wrap: wrap; gap: 0.6rem; }
    .btn {
      display: inline-block; padding: 0.5rem 1rem; border-radius: 8px;
      font-size: 0.9rem; font-weight: 500; text-decoration: none;
    }
    .btn-primary { background: var(--accent); color: #ffffff; }
    .btn-outline { border: 1px solid var(--border); color: var(--text); background: var(--surface); }
    .section { padding: 2rem 0; border-top: 1px solid var(--border); }
    h2 { font-size: 1.35rem; margin-bottom: 1rem; }
    h3 { font-size: 1.05rem; }
    .about-text { color: var(--muted); max-width: 72ch; }
    .timeline { display: flex; flex-direction: column; gap: 1rem; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1rem; }
    .card {
      background: var(--surface); border: 1px solid var(--border);
      border-radius: 10px; padding: 1.15rem;
    }
    .card-header { display: flex; justify-content: space-between; align-items: flex-start; gap: 0.75rem; flex-wrap: wrap; }
    .subtitle { color: var(--muted); font-size: 0.92rem; }
    .meta { color: var(--muted); font-size: 0.85rem; white-space: nowrap; }
    .bullets { margin-top: 0.65rem; padding-left: 1.2rem; color: var(--muted); font-size: 0.95rem; }
    .bullets li + li { margin-top: 0.3rem; }
    .card-desc { color: var(--muted); font-size: 0.94rem; margin-top: 0.4rem; }
    .tags { display: flex; flex-wrap: wrap; gap: 0.45rem; margin-top: 0.75rem; }
    .tag {
      background: var(--accent-soft); color: var(--accent);
      padding: 0.2rem 0.6rem; border-radius: 999px; font-size: 0.8rem; font-weight: 500;
    }
    .tag-lg { font-size: 0.88rem; padding: 0.3rem 0.75rem; }
    .card-links { display: flex; flex-wrap: wrap; gap: 0.85rem; margin-top: 0.75rem; }
    .text-link { color: var(--accent); text-decoration: none; font-size: 0.9rem; font-weight: 500; }
    .text-link:hover { text-decoration: underline; }
    .contact-card p + p { margin-top: 0.45rem; }
    footer { padding: 2rem 0; border-top: 1px solid var(--border); text-align: center; color: var(--muted); font-size: 0.85rem; }
    @media print {
      header, .menu-btn { display: none !important; }
      body { background: #ffffff; color: #000000; }
      .card { break-inside: avoid; border-color: #cccccc; }
    }
  </style>
</head>
<body>
  <header>
    <div class="container nav-inner">
      <a href="#" class="brand">${vm.hasName ? vm.name : "Portfolio"}</a>
      ${
        vm.sections.length > 0
          ? `<button class="menu-btn" aria-label="Toggle menu" onclick="document.getElementById('navLinks').classList.toggle('open')">Menu</button>
             <nav id="navLinks" class="nav-links">${navLinks}</nav>`
          : ""
      }
    </div>
  </header>

  <main class="container">
    <section class="hero">
      <div class="avatar" aria-hidden="true">${vm.initials}</div>
      <div>
        ${vm.hasName ? `<p class="hero-kicker">Hello, I'm</p><h1>${vm.name}</h1>` : `<h1>Portfolio</h1>`}
        ${vm.headline ? `<p class="headline">${vm.headline}</p>` : ""}
        ${quickLinks ? `<div class="hero-actions">${quickLinks}</div>` : ""}
      </div>
    </section>

    ${aboutSection}
    ${experienceSection}
    ${projectsSection}
    ${skillsSection}
    ${educationSection}
    ${certificationsSection}
    ${contactSection}
  </main>

  <footer>
    <div class="container">
      ${vm.hasName ? `&copy; ${vm.year} ${vm.name}` : `&copy; ${vm.year} Portfolio`}
    </div>
  </footer>
</body>
</html>`;
}
