import { themeCss } from "./theme.css.js";
import { scriptJs } from "./script.js.js";
import { renderNavbar, renderHero } from "./sections/hero.js";
import { renderAbout } from "./sections/about.js";
import { renderProjects } from "./sections/projects.js";
import { renderExperience } from "./sections/experience.js";
import { renderSkills } from "./sections/skills.js";
import { renderEducation } from "./sections/education.js";
import { renderContact } from "./sections/contact.js";
import { renderFooter } from "./sections/footer.js";

/**
 * Assembles the self-contained static portfolio HTML from a sanitised view model.
 */
export function render(vm) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${vm.title}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <style>${themeCss}</style>
</head>
<body>
  ${renderNavbar(vm)}
  <main>
    ${renderHero(vm)}
    ${renderAbout(vm)}
    ${renderProjects(vm)}
    ${renderExperience(vm)}
    ${renderSkills(vm)}
    ${renderEducation(vm)}
    ${renderContact(vm)}
  </main>
  ${renderFooter(vm)}
  <script>${scriptJs}</script>
</body>
</html>`;
}
