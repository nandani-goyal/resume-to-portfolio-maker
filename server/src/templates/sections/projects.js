import { icons } from "../icons.js";

export function renderProjects(vm) {
  if (!vm.projects.length) return "";
  const covers = vm.images.projects.covers;

  return `<section id="projects" class="section reveal">
    <div class="container">
      <div class="section-head">
        <div>
          <p class="eyebrow">Portfolio</p>
          <h2 class="section-title">Selected work <span class="count-badge">${vm.projects.length}</span></h2>
        </div>
      </div>

      <div class="projects-grid">
        ${vm.projects
          .map((p, i) => {
            const isFeatured = i === 0;
            const coverSvg = covers[i % covers.length];
            const visibleTech = p.techStack.slice(0, 6);
            const extraTech = p.techStack.length - 6;

            return `<article class="project-card${isFeatured ? " project-featured" : ""}">
              <div class="project-cover" aria-hidden="true">${coverSvg}</div>
              <div class="project-body">
                <h3 class="project-title">${p.title}</h3>
                ${p.description ? `<p class="project-desc">${p.description}</p>` : ""}
                ${
                  visibleTech.length
                    ? `<div class="chips">
                        ${visibleTech.map((t) => `<span class="chip">${t}</span>`).join("")}
                        ${extraTech > 0 ? `<span class="chip">+${extraTech}</span>` : ""}
                      </div>`
                    : ""
                }
                ${
                  p.links.length
                    ? `<div class="project-links">
                        ${p.links
                          .map(
                            (l) =>
                              `<a href="${l.url}" target="_blank" rel="noopener noreferrer" class="project-link-pill">${l.label} ${icons.arrowUpRight}</a>`
                          )
                          .join("")}
                      </div>`
                    : ""
                }
              </div>
            </article>`;
          })
          .join("")}
      </div>
    </div>
  </section>`;
}
