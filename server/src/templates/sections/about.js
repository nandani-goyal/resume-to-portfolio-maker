export function renderAbout(vm) {
  if (!vm.about) return "";
  return `<section id="about" class="section reveal">
    <div class="container">
      <p class="eyebrow">About</p>
      <p class="about-body">${vm.about}</p>
    </div>
  </section>`;
}
