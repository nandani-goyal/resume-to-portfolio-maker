/**
 * Theme CSS for the static portfolio.
 * Dark mode is default; [data-theme="light"] overrides for light mode.
 */
export const themeCss = `
:root {
  --bg: #082326;
  --bg-glow: rgba(27, 69, 73, 0.55);
  --card: #15383C;
  --card-hover: #1B4549;
  --text: #F2EBD5;
  --muted: #9DB5A8;
  --accent: #F2AE78;
  --accent-text: #F2AE78;
  --accent-ink: #082326;
  --border: rgba(242, 235, 213, 0.10);
  --nav-bg: rgba(8, 35, 38, 0.78);
  --pill-hover: rgba(242, 235, 213, 0.08);
  --font-serif: "Instrument Serif", Georgia, serif;
  --font-sans: "Inter", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
}

[data-theme="light"] {
  --bg: #F6F0DE;
  --bg-glow: rgba(179, 95, 43, 0.08);
  --card: #FFFFFF;
  --card-hover: #FAF6EA;
  --text: #0B2A2D;
  --muted: #4E6B66;
  --accent: #F2AE78;
  --accent-text: #B35F2B;
  --accent-ink: #0B2A2D;
  --border: rgba(8, 35, 38, 0.12);
  --nav-bg: rgba(246, 240, 222, 0.82);
  --pill-hover: rgba(8, 35, 38, 0.06);
}

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; }
body {
  font-family: var(--font-sans);
  background-color: var(--bg);
  background-image:
    radial-gradient(ellipse 70% 50% at 70% 10%, var(--bg-glow), transparent 70%),
    linear-gradient(to right, var(--border) 1px, transparent 1px),
    linear-gradient(to bottom, var(--border) 1px, transparent 1px);
  background-size: 100% 100%, 48px 48px, 48px 48px;
  color: var(--text);
  line-height: 1.65;
  overflow-wrap: anywhere;
  transition: background-color 200ms ease, color 200ms ease;
}

.container { max-width: 1120px; margin: 0 auto; padding: 0 1.25rem; }
section[id] { scroll-margin-top: 5.5rem; }

/* Focus rings */
:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
  border-radius: 6px;
}

/* Navbar */
.site-header {
  position: sticky; top: 0; z-index: 40;
  background: var(--nav-bg);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border);
}
.nav-inner {
  display: flex; align-items: center; justify-content: space-between;
  gap: 1rem; height: 4.25rem;
}
.brand {
  display: inline-flex; align-items: center; gap: 0.65rem;
  text-decoration: none; color: var(--text); font-weight: 600; font-size: 1rem;
  min-width: 0;
}
.brand-tile {
  width: 2rem; height: 2rem; border-radius: 8px;
  background: #F2EBD5; color: #082326;
  font-family: var(--font-serif); font-size: 1.15rem; font-weight: 700;
  display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0;
}
.brand-dot { color: var(--accent); }

.nav-links { display: flex; align-items: center; gap: 0.35rem; }
.nav-link {
  color: var(--muted); text-decoration: none; font-size: 0.9rem; font-weight: 500;
  padding: 0.4rem 0.75rem; border-radius: 999px;
  transition: background-color 180ms ease, color 180ms ease;
  position: relative;
}
.nav-link:hover { background: var(--pill-hover); color: var(--text); }
.nav-link.active {
  background: var(--card); color: var(--text);
}
.nav-link.active::after {
  content: ""; position: absolute; left: 0.75rem; right: 0.75rem; bottom: 0.2rem;
  height: 2px; background: var(--accent); border-radius: 2px;
}

.nav-actions { display: flex; align-items: center; gap: 0.5rem; }
.nav-cta {
  display: inline-flex; align-items: center; gap: 0.35rem;
  padding: 0.45rem 0.9rem; border-radius: 999px;
  border: 1px solid var(--border); color: var(--text); text-decoration: none;
  font-size: 0.88rem; font-weight: 500;
  transition: background-color 180ms ease, border-color 180ms ease;
}
.nav-cta:hover { background: var(--pill-hover); border-color: var(--accent); }

.icon-btn {
  display: inline-flex; align-items: center; justify-content: center;
  width: 2.25rem; height: 2.25rem; border-radius: 999px;
  border: 1px solid var(--border); background: transparent; color: var(--text);
  cursor: pointer; transition: background-color 180ms ease;
}
.icon-btn:hover { background: var(--pill-hover); }
.menu-btn { display: none; }

@media (max-width: 960px) {
  .menu-btn { display: inline-flex; }
  .nav-cta { display: none; }
  .nav-links {
    display: none; flex-direction: column; align-items: stretch;
    position: absolute; top: 4.25rem; left: 0; right: 0;
    background: var(--card); border-bottom: 1px solid var(--border);
    padding: 0.75rem 1.25rem 1rem; gap: 0.25rem;
  }
  .nav-links.open { display: flex; }
}

/* Hero */
.hero { padding: 4.5rem 0 3.5rem; }
.hero-grid {
  display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
  gap: 3rem; align-items: center;
}
.hero-grid.centered {
  grid-template-columns: minmax(0, 720px);
  justify-content: center;
  text-align: center;
}
.hero-grid.centered .hero-eyebrow,
.hero-grid.centered .hero-actions { justify-content: center; }

@media (max-width: 960px) {
  .hero { padding: 3rem 0 2.5rem; }
  .hero-grid { grid-template-columns: minmax(0, 1fr); gap: 2rem; }
}

.hero-eyebrow {
  display: inline-flex; align-items: center; gap: 0.6rem;
  color: var(--muted); font-size: 0.9rem; margin-bottom: 1.25rem;
}
.avatar-sm {
  width: 2rem; height: 2rem; border-radius: 50%;
  background: var(--card); border: 1px solid var(--border);
  color: var(--accent-text); font-size: 0.78rem; font-weight: 700;
  display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0;
}
.hero-title {
  font-family: var(--font-serif);
  font-size: clamp(2.6rem, 6vw, 4.4rem);
  line-height: 1.05; letter-spacing: -0.02em; font-weight: 400;
  margin-bottom: 1.25rem;
}
.hero-title .line { display: block; }
.hero-title .accent-italic { color: var(--accent-text); font-style: italic; }
.hero-teaser { color: var(--muted); font-size: 1.05rem; max-width: 54ch; margin-bottom: 1.75rem; }
.hero-grid.centered .hero-teaser { margin-left: auto; margin-right: auto; }

.hero-actions { display: flex; flex-wrap: wrap; gap: 0.75rem; }
.btn {
  display: inline-flex; align-items: center; gap: 0.45rem;
  padding: 0.7rem 1.25rem; border-radius: 999px;
  font-size: 0.92rem; font-weight: 600; text-decoration: none;
  transition: transform 180ms ease, background-color 180ms ease, border-color 180ms ease;
}
.btn:hover { transform: translateY(-1px); }
.btn-peach { background: var(--accent); color: var(--accent-ink); }
.btn-ghost { border: 1px solid var(--border); color: var(--text); background: transparent; }
.btn-ghost:hover { background: var(--pill-hover); }

/* Hero Right Tab Card */
.work-card {
  background: var(--card); border: 1px solid var(--border);
  border-radius: 24px; padding: 1.5rem;
  transform: rotate(2deg);
  transition: transform 240ms ease, background-color 200ms ease;
  min-width: 0;
}
.work-card:hover { transform: rotate(0deg); }
@media (max-width: 960px) { .work-card { transform: none; } }

.work-card-head {
  display: flex; align-items: center; justify-content: space-between;
  margin-bottom: 1rem;
}
.work-card-title { font-weight: 600; font-size: 0.95rem; }
.work-tabs { display: flex; gap: 0.4rem; margin-bottom: 1rem; }
.work-tab {
  background: transparent; border: 1px solid var(--border); color: var(--muted);
  padding: 0.3rem 0.7rem; border-radius: 999px; font-size: 0.8rem; font-weight: 600;
  cursor: pointer; transition: background-color 160ms ease, color 160ms ease, border-color 160ms ease;
}
.work-tab[aria-selected="true"] {
  background: var(--accent); color: var(--accent-ink); border-color: var(--accent);
}
.tab-panel[hidden] { display: none; }
.tab-illus { width: 100%; height: auto; max-height: 130px; margin-bottom: 0.85rem; border-radius: 12px; }
.panel-eyebrow { font-size: 0.75rem; letter-spacing: 0.08em; text-transform: uppercase; color: var(--accent-text); font-weight: 600; }
.panel-heading { font-family: var(--font-serif); font-size: 1.65rem; font-weight: 400; margin: 0.2rem 0 0.75rem; }
.chips { display: flex; flex-wrap: wrap; gap: 0.4rem; }
.chip {
  background: var(--pill-hover); border: 1px solid var(--border);
  padding: 0.22rem 0.6rem; border-radius: 999px; font-size: 0.8rem; color: var(--text);
}
.panel-link {
  display: inline-flex; align-items: center; gap: 0.3rem;
  margin-top: 1rem; color: var(--accent-text); text-decoration: none; font-size: 0.88rem; font-weight: 600;
}
.panel-link:hover { text-decoration: underline; }

/* Sections */
.section { padding: 3.5rem 0; border-top: 1px solid var(--border); }
.eyebrow {
  font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.1em;
  color: var(--accent-text); font-weight: 600; margin-bottom: 0.5rem;
}
.section-title {
  font-family: var(--font-serif); font-size: clamp(1.9rem, 3.5vw, 2.5rem);
  font-weight: 400; letter-spacing: -0.015em; margin-bottom: 1.5rem;
}
.about-body { color: var(--muted); font-size: 1.08rem; max-width: 68ch; }

/* Placeholder cards for Part 2 sections */
.cards-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1rem; }
.card {
  background: var(--card); border: 1px solid var(--border);
  border-radius: 16px; padding: 1.25rem; min-width: 0;
  transition: background-color 180ms ease;
}
.card:hover { background: var(--card-hover); }
.card-title { font-size: 1.05rem; font-weight: 600; margin-bottom: 0.25rem; }
.card-sub { color: var(--muted); font-size: 0.9rem; margin-bottom: 0.5rem; }
.card-bullets { padding-left: 1.15rem; color: var(--muted); font-size: 0.92rem; margin-top: 0.5rem; }
.card-bullets li + li { margin-top: 0.25rem; }

/* Projects (Part 2) */
.count-badge {
  display: inline-flex; align-items: center; justify-content: center;
  font-family: var(--font-sans); font-size: 0.85rem; font-weight: 600;
  background: var(--card); border: 1px solid var(--border); color: var(--accent-text);
  padding: 0.15rem 0.6rem; border-radius: 999px; vertical-align: middle; margin-left: 0.4rem;
}
.projects-grid {
  display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.25rem;
}
.project-card {
  background: var(--card); border: 1px solid var(--border); border-radius: 20px;
  overflow: hidden; display: flex; flex-direction: column; min-width: 0;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.14);
  transition: transform 200ms ease, border-color 200ms ease, box-shadow 200ms ease, background-color 200ms ease;
}
.project-card:hover {
  transform: translateY(-3px);
  border-color: rgba(242, 174, 120, 0.45);
  box-shadow: 0 12px 30px rgba(242, 174, 120, 0.08);
  background: var(--card-hover);
}
.project-cover { width: 100%; aspect-ratio: 16 / 8; overflow: hidden; border-bottom: 1px solid var(--border); }
.project-cover svg { width: 100%; height: 100%; display: block; object-fit: cover; }
.project-body { padding: 1.35rem; display: flex; flex-direction: column; gap: 0.75rem; flex: 1; min-width: 0; }
.project-title { font-family: var(--font-serif); font-size: 1.45rem; font-weight: 400; line-height: 1.2; }
.project-desc {
  color: var(--muted); font-size: 0.94rem;
  display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden;
}
.project-links { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-top: auto; padding-top: 0.35rem; }
.project-link-pill {
  display: inline-flex; align-items: center; gap: 0.35rem;
  padding: 0.4rem 0.85rem; border-radius: 999px;
  border: 1px solid var(--border); color: var(--text); text-decoration: none;
  font-size: 0.84rem; font-weight: 500;
  transition: background-color 180ms ease, border-color 180ms ease;
}
.project-link-pill:hover { background: var(--pill-hover); border-color: var(--accent); }

@media (min-width: 900px) {
  .project-featured { grid-column: 1 / -1; flex-direction: row; align-items: stretch; }
  .project-featured .project-cover { width: 44%; aspect-ratio: auto; border-bottom: none; border-right: 1px solid var(--border); }
  .project-featured .project-body { padding: 1.75rem; }
}
@media (max-width: 760px) {
  .projects-grid { grid-template-columns: minmax(0, 1fr); }
}

/* Experience Timeline (Part 2) */
.timeline { position: relative; display: flex; flex-direction: column; gap: 1.5rem; padding: 0.5rem 0; }
.timeline::before {
  content: ""; position: absolute; top: 0; bottom: 0; left: 50%;
  width: 2px; background: var(--border); transform: translateX(-50%);
}
.timeline-item { position: relative; width: 50%; padding: 0 2rem; min-width: 0; }
.timeline-item.left { align-self: flex-start; }
.timeline-item.right { align-self: flex-end; }
.timeline-dot {
  position: absolute; top: 1.35rem; width: 12px; height: 12px; border-radius: 50%;
  background: var(--accent); border: 2px solid var(--bg); z-index: 2;
}
.timeline-item.left .timeline-dot { right: -6px; }
.timeline-item.right .timeline-dot { left: -6px; }
.timeline-card {
  position: relative; background: var(--card); border: 1px solid var(--border);
  border-radius: 16px; padding: 1.25rem 1.35rem;
  transition: background-color 180ms ease, border-color 180ms ease;
}
.timeline-card:hover { background: var(--card-hover); border-color: rgba(242, 174, 120, 0.35); }
.timeline-date {
  font-size: 0.78rem; text-transform: uppercase; letter-spacing: 0.08em;
  color: var(--muted); font-weight: 600; margin-bottom: 0.25rem;
}
.timeline-role { font-family: var(--font-serif); font-size: 1.35rem; font-weight: 400; line-height: 1.2; }
.timeline-org { color: var(--accent-text); font-size: 0.94rem; font-weight: 500; margin-top: 0.2rem; }
.timeline-loc { color: var(--muted); font-weight: 400; }

@media (max-width: 899px) {
  .timeline::before { left: 12px; transform: none; }
  .timeline-item { width: 100%; padding: 0 0 0 2.25rem; }
  .timeline-item.left, .timeline-item.right { align-self: stretch; }
  .timeline-item.left .timeline-dot, .timeline-item.right .timeline-dot { left: 6px; right: auto; }
}

/* Skills Grid (Part 2) */
.skill-group + .skill-group { margin-top: 2rem; }
.skill-group-title {
  display: flex; align-items: center; gap: 0.5rem;
  font-size: 1rem; font-weight: 600; color: var(--text); margin-bottom: 0.85rem;
}
.skills-grid {
  display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 0.75rem;
}
@media (max-width: 520px) {
  .skills-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
.skill-card {
  display: flex; align-items: center; gap: 0.65rem;
  background: var(--card); border: 1px solid var(--border); border-radius: 14px;
  padding: 0.65rem 0.85rem; min-width: 0;
  transition: transform 180ms ease, box-shadow 180ms ease, border-color 180ms ease, background-color 180ms ease;
}
.skill-card:hover, .skill-card:focus-visible {
  transform: translateY(-2px);
  border-color: rgba(242, 174, 120, 0.45);
  box-shadow: 0 6px 18px rgba(242, 174, 120, 0.10);
  background: var(--card-hover);
}
.skill-monogram {
  width: 28px; height: 28px; border-radius: 8px; flex-shrink: 0;
  background: rgba(242, 174, 120, 0.16); color: var(--accent-text);
  font-size: 0.72rem; font-weight: 700;
  display: inline-flex; align-items: center; justify-content: center;
}
.skill-name { font-size: 0.88rem; font-weight: 500; overflow-wrap: anywhere; }

/* Education & Certifications (Part 2) */
.edu-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1rem; }
@media (max-width: 720px) { .edu-grid { grid-template-columns: minmax(0, 1fr); } }
.edu-card { display: flex; align-items: flex-start; gap: 0.9rem; }
.edu-icon {
  width: 36px; height: 36px; border-radius: 10px; flex-shrink: 0;
  background: rgba(242, 174, 120, 0.14); color: var(--accent-text);
  display: inline-flex; align-items: center; justify-content: center;
}
.edu-meta { color: var(--muted); font-size: 0.85rem; margin-top: 0.25rem; }
.certs-block { margin-top: 2rem; }
.certs-heading {
  display: flex; align-items: center; gap: 0.5rem;
  font-size: 1.05rem; font-weight: 600; margin-bottom: 0.85rem;
}
.certs-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 0.85rem; }
.cert-card {
  display: flex; align-items: center; justify-content: space-between; gap: 0.75rem;
  border: 1px solid var(--border); border-radius: 14px; padding: 0.9rem 1.1rem;
  background: transparent; min-width: 0;
  transition: background-color 180ms ease, border-color 180ms ease;
}
.cert-card:hover { background: var(--pill-hover); border-color: rgba(242, 174, 120, 0.35); }
.cert-title { font-size: 0.95rem; font-weight: 600; }

/* Contact */
.contact-grid {
  display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
  gap: 2rem; align-items: center;
}
@media (max-width: 960px) { .contact-grid { grid-template-columns: minmax(0, 1fr); } }

.contact-ivory {
  background: #F2EBD5; color: #082326;
  border-radius: 36px; padding: 2.5rem 2rem;
}
.contact-kicker { color: #4E6B66; font-size: 0.92rem; font-weight: 600; margin-bottom: 0.65rem; }
.contact-headline {
  font-family: var(--font-serif); font-size: clamp(1.75rem, 3.2vw, 2.35rem);
  line-height: 1.18; font-weight: 400; margin-bottom: 1.5rem;
}
.btn-dark {
  display: inline-flex; align-items: center; gap: 0.45rem;
  background: #082326; color: #F2EBD5;
  padding: 0.7rem 1.3rem; border-radius: 999px;
  text-decoration: none; font-size: 0.92rem; font-weight: 600;
}
.contact-pills { display: flex; flex-wrap: wrap; gap: 0.65rem; }
.contact-pill {
  display: inline-flex; align-items: center; gap: 0.5rem;
  padding: 0.65rem 1.1rem; border-radius: 999px;
  border: 1px solid var(--border); color: var(--text); text-decoration: none;
  font-size: 0.9rem; transition: background-color 180ms ease;
}
a.contact-pill:hover { background: rgba(242, 235, 213, 0.12); }

/* Footer */
.site-footer {
  border-top: 1px solid var(--border); padding: 2rem 0;
  color: var(--muted); font-size: 0.88rem;
}
.footer-inner {
  display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1rem;
}
.footer-links { display: flex; flex-wrap: wrap; gap: 1rem; }
.footer-links a { color: var(--muted); text-decoration: none; }
.footer-links a:hover { color: var(--text); }

/* Reveal on scroll */
.reveal { opacity: 0; transform: translateY(12px); transition: opacity 240ms ease, transform 240ms ease; }
.reveal.visible { opacity: 1; transform: translateY(0); }

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  .reveal { opacity: 1; transform: none; transition: none; }
  .work-card, .btn, .nav-link, .contact-pill { transition: none; transform: none; }
}

@media print {
  .site-header, .menu-btn, .icon-btn, .hero-actions, .work-tabs { display: none !important; }
  body { background: #ffffff !important; color: #000000 !important; }
  .card, .contact-ivory { border-color: #cccccc; break-inside: avoid; }
}
`;
