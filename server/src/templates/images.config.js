/**
 * Self-contained inline-SVG illustrations in the teal / ivory / peach palette.
 * Separate from profile data so a future Edit Portfolio feature can swap them.
 */

const heroTab1 = `<svg viewBox="0 0 240 130" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" class="tab-illus">
  <polygon points="120,18 205,52 120,86 35,52" fill="#1B4549" stroke="#F2EBD5" stroke-opacity="0.22" stroke-width="1.2"/>
  <polygon points="120,36 195,66 120,96 45,66" fill="#15383C" stroke="#F2AE78" stroke-opacity="0.55" stroke-width="1.2"/>
  <polygon points="120,54 185,80 120,106 55,80" fill="#082326" stroke="#9DB5A8" stroke-opacity="0.4" stroke-width="1.2"/>
  <circle cx="120" cy="52" r="5" fill="#F2AE78"/>
</svg>`;

const heroTab2 = `<svg viewBox="0 0 240 130" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" class="tab-illus">
  <rect x="34" y="22" width="110" height="68" rx="10" fill="#1B4549" stroke="#F2EBD5" stroke-opacity="0.2"/>
  <rect x="66" y="36" width="110" height="68" rx="10" fill="#15383C" stroke="#F2AE78" stroke-opacity="0.5"/>
  <rect x="98" y="50" width="110" height="62" rx="10" fill="#082326" stroke="#9DB5A8" stroke-opacity="0.4"/>
  <circle cx="118" cy="70" r="4" fill="#F2AE78"/>
  <line x1="130" y1="70" x2="188" y2="70" stroke="#F2EBD5" stroke-opacity="0.35" stroke-width="2" stroke-linecap="round"/>
  <line x1="114" y1="84" x2="174" y2="84" stroke="#9DB5A8" stroke-opacity="0.35" stroke-width="2" stroke-linecap="round"/>
</svg>`;

const heroTab3 = `<svg viewBox="0 0 240 130" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" class="tab-illus">
  <polygon points="60,26 150,26 180,62 90,62" fill="#1B4549" stroke="#9DB5A8" stroke-opacity="0.35"/>
  <polygon points="50,48 140,48 170,84 80,84" fill="#15383C" stroke="#F2EBD5" stroke-opacity="0.25"/>
  <polygon points="40,70 130,70 160,106 70,106" fill="#082326" stroke="#F2AE78" stroke-opacity="0.6"/>
  <circle cx="150" cy="48" r="6" fill="#F2AE78" fill-opacity="0.85"/>
</svg>`;

const coverGrid = `<svg viewBox="0 0 320 160" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <rect width="320" height="160" fill="#15383C"/>
  <path d="M0 40H320M0 80H320M0 120H320M80 0V160M160 0V160M240 0V160" stroke="#F2EBD5" stroke-opacity="0.08"/>
  <circle cx="160" cy="80" r="26" stroke="#F2AE78" stroke-opacity="0.5" stroke-width="1.5"/>
  <circle cx="160" cy="80" r="6" fill="#F2AE78"/>
</svg>`;

const coverNodes = `<svg viewBox="0 0 320 160" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <rect width="320" height="160" fill="#15383C"/>
  <line x1="60" y1="50" x2="160" y2="40" stroke="#9DB5A8" stroke-opacity="0.35"/>
  <line x1="160" y1="40" x2="250" y2="95" stroke="#9DB5A8" stroke-opacity="0.35"/>
  <line x1="60" y1="50" x2="120" y2="115" stroke="#9DB5A8" stroke-opacity="0.35"/>
  <line x1="120" y1="115" x2="250" y2="95" stroke="#F2AE78" stroke-opacity="0.55"/>
  <circle cx="60" cy="50" r="6" fill="#F2EBD5" fill-opacity="0.7"/>
  <circle cx="160" cy="40" r="8" fill="#F2AE78"/>
  <circle cx="120" cy="115" r="6" fill="#9DB5A8"/>
  <circle cx="250" cy="95" r="7" fill="#F2EBD5" fill-opacity="0.7"/>
</svg>`;

const coverWaves = `<svg viewBox="0 0 320 160" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <rect width="320" height="160" fill="#15383C"/>
  <path d="M0 95 Q 80 55, 160 95 T 320 95" stroke="#9DB5A8" stroke-opacity="0.4" stroke-width="1.5" fill="none"/>
  <path d="M0 115 Q 80 75, 160 115 T 320 115" stroke="#F2AE78" stroke-opacity="0.55" stroke-width="1.5" fill="none"/>
</svg>`;

const coverBlocks = `<svg viewBox="0 0 320 160" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <rect width="320" height="160" fill="#15383C"/>
  <rect x="48" y="36" width="64" height="40" rx="8" fill="#1B4549" stroke="#F2EBD5" stroke-opacity="0.18"/>
  <rect x="128" y="56" width="64" height="40" rx="8" fill="#082326" stroke="#F2AE78" stroke-opacity="0.5"/>
  <rect x="208" y="76" width="64" height="40" rx="8" fill="#1B4549" stroke="#9DB5A8" stroke-opacity="0.35"/>
</svg>`;

export const DEFAULT_IMAGES = {
  hero: {
    tabs: [heroTab1, heroTab2, heroTab3],
  },
  projects: {
    covers: [coverGrid, coverNodes, coverWaves, coverBlocks],
  },
};

/**
 * Merges optional image overrides over defaults.
 */
export function resolveImages(overrides = {}) {
  return {
    hero: {
      tabs: overrides?.hero?.tabs?.length ? overrides.hero.tabs : DEFAULT_IMAGES.hero.tabs,
    },
    projects: {
      covers: overrides?.projects?.covers?.length ? overrides.projects.covers : DEFAULT_IMAGES.projects.covers,
    },
  };
}
