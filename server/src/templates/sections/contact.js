import { icons } from "../icons.js";

const CONTACT_HEADLINE =
  "Have an opportunity, an idea, or just want to say hello? My inbox is open.";

export function renderContact(vm) {
  if (!vm.hasContact) return "";

  const pills = [
    vm.contact.emailHref
      ? `<a href="${vm.contact.emailHref}" class="contact-pill">${icons.mail}<span>${vm.contact.email}</span></a>`
      : "",
    vm.contact.phoneHref
      ? `<a href="${vm.contact.phoneHref}" class="contact-pill">${icons.phone}<span>${vm.contact.phone}</span></a>`
      : vm.contact.phone
      ? `<span class="contact-pill">${icons.phone}<span>${vm.contact.phone}</span></span>`
      : "",
    vm.contact.linkedin
      ? `<a href="${vm.contact.linkedin}" target="_blank" rel="noopener noreferrer" class="contact-pill">${icons.linkedin}<span>LinkedIn</span></a>`
      : "",
    vm.contact.github
      ? `<a href="${vm.contact.github}" target="_blank" rel="noopener noreferrer" class="contact-pill">${icons.github}<span>GitHub</span></a>`
      : "",
    vm.contact.website
      ? `<a href="${vm.contact.website}" target="_blank" rel="noopener noreferrer" class="contact-pill">${icons.globe}<span>Website</span></a>`
      : "",
    vm.contact.location
      ? `<span class="contact-pill">${icons.mapPin}<span>${vm.contact.location}</span></span>`
      : "",
  ]
    .filter(Boolean)
    .join("");

  return `<section id="contact" class="section reveal">
    <div class="container">
      <div class="contact-grid">
        <div class="contact-ivory">
          <p class="contact-kicker">Let&rsquo;s Connect.</p>
          <h2 class="contact-headline">${CONTACT_HEADLINE}</h2>
          ${vm.contact.emailHref ? `<a href="${vm.contact.emailHref}" class="btn-dark">Send an email ${icons.arrowRight}</a>` : ""}
        </div>
        <div class="contact-pills">${pills}</div>
      </div>
    </div>
  </section>`;
}
