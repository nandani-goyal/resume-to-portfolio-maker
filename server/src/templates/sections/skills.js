import { icons } from "../icons.js";

const GROUP_ICONS = {
  Languages: icons.code,
  Frontend: icons.layout,
  Backend: icons.server,
  Databases: icons.database,
  "Cloud & DevOps": icons.cloud,
  "Data & AI": icons.brain,
  Tools: icons.wrench,
  Other: icons.grid,
  Skills: icons.grid,
};

function getMonogram(skill) {
  const clean = skill.replace(/[^a-zA-Z0-9]/g, "");
  return (clean.slice(0, 2) || skill.slice(0, 2)).toUpperCase();
}

function renderSkillGrid(items) {
  return `<div class="skills-grid">
    ${items
      .map(
        (s) => `<div class="skill-card" tabindex="0">
          <span class="skill-monogram" aria-hidden="true">${getMonogram(s)}</span>
          <span class="skill-name">${s}</span>
        </div>`
      )
      .join("")}
  </div>`;
}

export function renderSkills(vm) {
  if (!vm.skillGroups.length) return "";
  const singleGroup = vm.skillGroups.length === 1;

  return `<section id="skills" class="section reveal">
    <div class="container">
      <p class="eyebrow">Capabilities</p>
      <h2 class="section-title">Skills</h2>
      ${
        singleGroup
          ? renderSkillGrid(vm.skillGroups[0].items)
          : vm.skillGroups
              .map(
                (g) => `<div class="skill-group">
                  <h3 class="skill-group-title">${GROUP_ICONS[g.name] || icons.grid}<span>${g.name}</span></h3>
                  ${renderSkillGrid(g.items)}
                </div>`
              )
              .join("")
      }
    </div>
  </section>`;
}
