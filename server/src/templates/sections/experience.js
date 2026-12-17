export function renderExperience(vm) {
  if (!vm.experience.length) return "";

  return `<section id="experience" class="section">
    <div class="container">
      <p class="eyebrow">Career</p>
      <h2 class="section-title">Experience</h2>
      <div class="timeline">
        ${vm.experience
          .map(
            (e, i) => `<article class="timeline-item ${i % 2 === 0 ? "left" : "right"} reveal">
              <span class="timeline-dot" aria-hidden="true"></span>
              <div class="timeline-card">
                ${e.dateRange ? `<p class="timeline-date">${e.dateRange}</p>` : ""}
                <h3 class="timeline-role">${e.role || e.company}</h3>
                ${
                  e.role && e.company
                    ? `<p class="timeline-org">${e.company}${e.location ? ` <span class="timeline-loc">· ${e.location}</span>` : ""}</p>`
                    : ""
                }
                ${
                  e.bullets.length
                    ? `<ul class="card-bullets">${e.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>`
                    : ""
                }
              </div>
            </article>`
          )
          .join("")}
      </div>
    </div>
  </section>`;
}
