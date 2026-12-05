// Mark the current section when a visitor follows an in-page link.
const sectionLinks = document.querySelectorAll('nav a[href^="#"]');

function markCurrentSection() {
  for (const link of sectionLinks) {
    if (link.hash === window.location.hash) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  }
}

window.addEventListener('hashchange', markCurrentSection);
markCurrentSection();
