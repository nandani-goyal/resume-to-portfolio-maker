import { icons } from "../icons.js";

export function renderEducation(vm) {
  if (!vm.education.length && !vm.certifications.length) return "";

  return `<section id="education" class="section reveal">
    <div class="container">
      <p class="eyebrow">Background</p>
      <h2 class="section-title">Education &amp; Certifications</h2>

      ${
        vm.education.length
          ? `<div class="edu-grid">
              ${vm.education
                .map(
                  (e) => `<article class="card edu-card">
                    <div class="edu-icon" aria-hidden="true">${icons.graduationCap}</div>
                    <div>
                      <h3 class="card-title">${e.institution}</h3>
                      ${e.degree || e.field ? `<p class="card-sub">${[e.degree, e.field].filter(Boolean).join(" — ")}</p>` : ""}
                      ${e.dateRange || e.grade ? `<p class="edu-meta">${[e.dateRange, e.grade ? `Grade: ${e.grade}` : ""].filter(Boolean).join(" · ")}</p>` : ""}
                    </div>
                  </article>`
                )
                .join("")}
            </div>`
          : ""
      }

      ${
        vm.certifications.length
          ? `<div class="certs-block">
              <h3 class="certs-heading">${icons.award}<span>Certifications &amp; achievements</span></h3>
              <div class="certs-grid">
                ${vm.certifications
                  .map(
                    (c) => `<article class="cert-card">
                      <div>
                        <h4 class="cert-title">${c.title}</h4>
                        ${c.issuer || c.year ? `<p class="card-sub" style="margin:0;">${[c.issuer, c.year].filter(Boolean).join(" · ")}</p>` : ""}
                      </div>
                      ${
                        c.link
                          ? `<a href="${c.link}" target="_blank" rel="noopener noreferrer" class="project-link-pill">View ${icons.arrowUpRight}</a>`
                          : ""
                      }
                    </article>`
                  )
                  .join("")}
              </div>
            </div>`
          : ""
      }
    </div>
  </section>`;
}
