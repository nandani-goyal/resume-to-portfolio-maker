import { icons } from "../icons.js";

export function renderFooter(vm) {
  const links = vm.sections
    .map((s) => `<a href="#${s.id}">${s.label}</a>`)
    .join("");

  return `<footer class="site-footer">
    <div class="container footer-inner">
      <div>${vm.hasName ? `&copy; ${vm.year} ${vm.name}` : `&copy; ${vm.year} Portfolio`}</div>
      <nav class="footer-links" aria-label="Footer">${links}</nav>
      <a href="#home" class="text-link" style="color:var(--accent-text);text-decoration:none;display:inline-flex;align-items:center;gap:0.3rem;">Back to top ${icons.arrowUp}</a>
    </div>
  </footer>`;
}
