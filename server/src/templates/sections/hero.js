import { icons } from "../icons.js";

export function renderNavbar(vm) {
  const navItems = [
    `<a href="#home" class="nav-link active" aria-current="page">Home</a>`,
    ...vm.sections.map((s) => `<a href="#${s.id}" class="nav-link">${s.label}</a>`),
  ].join("");

  return `<header class="site-header">
    <div class="container nav-inner">
      <a href="#home" class="brand">
        <span class="brand-tile" aria-hidden="true">${vm.initials}</span>
        <span>${vm.hasName ? vm.name : "Portfolio"}<span class="brand-dot">.</span></span>
      </a>

      <nav id="navLinks" class="nav-links" aria-label="Primary">${navItems}</nav>

      <div class="nav-actions">
        ${vm.hasContact ? `<a href="#contact" class="nav-cta">Get in touch ${icons.arrowRight}</a>` : ""}
        <button id="themeToggle" class="icon-btn" aria-label="Toggle color theme" type="button">
          <span id="iconSun">${icons.sun}</span>
          <span id="iconMoon" style="display:none">${icons.moon}</span>
        </button>
        <button id="menuBtn" class="icon-btn menu-btn" aria-label="Toggle navigation menu" aria-expanded="false" type="button">
          ${icons.menu}
        </button>
      </div>
    </div>
  </header>`;
}

export function renderHero(vm) {
  const hasSkillsCard = vm.skillGroups.length > 0;
  const tabs = vm.skillGroups.slice(0, 3);

  const primaryTarget = vm.projects.length
    ? "#projects"
    : vm.experience.length
    ? "#experience"
    : vm.skills.length
    ? "#skills"
    : null;

  const rightCard = hasSkillsCard
    ? `<aside class="work-card" aria-label="Skills overview">
        <div class="work-card-head">
          <span class="work-card-title">What I work on<span class="brand-dot">.</span></span>
          ${icons.arrowUpRight}
        </div>
        ${
          tabs.length >= 2
            ? `<div class="work-tabs" role="tablist" aria-label="Skill categories">
                ${tabs
                  .map(
                    (g, i) =>
                      `<button role="tab" id="tab-${i}" aria-controls="panel-${i}" aria-selected="${i === 0}" tabindex="${i === 0 ? "0" : "-1"}" class="work-tab" type="button">0${i + 1}</button>`
                  )
                  .join("")}
              </div>`
            : ""
        }
        ${tabs
          .map(
            (g, i) => `<div id="panel-${i}" role="tabpanel" aria-labelledby="tab-${i}" class="tab-panel"${i > 0 ? " hidden" : ""}>
              ${vm.images.hero.tabs[i % vm.images.hero.tabs.length]}
              <div class="panel-eyebrow">0${i + 1} / ${g.name}</div>
              <h2 class="panel-heading">${g.name}</h2>
              <div class="chips">${g.items.slice(0, 10).map((s) => `<span class="chip">${s}</span>`).join("")}</div>
              ${vm.projects.length ? `<a href="#projects" class="panel-link">View projects ${icons.arrowRight}</a>` : ""}
            </div>`
          )
          .join("")}
      </aside>`
    : "";

  return `<section id="home" class="hero">
    <div class="container">
      <div class="hero-grid${hasSkillsCard ? "" : " centered"}">
        <div class="hero-left">
          ${
            vm.hasName || vm.headline
              ? `<div class="hero-eyebrow">
                  <span class="avatar-sm" aria-hidden="true">${vm.initials}</span>
                  <span>${[vm.name, vm.headline].filter(Boolean).join(" · ")}</span>
                </div>`
              : ""
          }
          <h1 class="hero-title">
            ${vm.hasName ? `<span class="line">Hello, I&rsquo;m</span><span class="line">${vm.name}</span>` : `<span class="line">Portfolio</span>`}
            ${vm.headline ? `<span class="line accent-italic">${vm.headline}</span>` : ""}
          </h1>
          ${vm.heroTeaser ? `<p class="hero-teaser">${vm.heroTeaser}</p>` : ""}
          ${
            primaryTarget || vm.experience.length
              ? `<div class="hero-actions">
                  ${primaryTarget ? `<a href="${primaryTarget}" class="btn btn-peach">Explore my work ${icons.arrowRight}</a>` : ""}
                  ${vm.experience.length ? `<a href="#experience" class="btn btn-ghost">View experience ${icons.arrowRight}</a>` : ""}
                </div>`
              : ""
          }
        </div>
        ${rightCard}
      </div>
    </div>
  </section>`;
}
