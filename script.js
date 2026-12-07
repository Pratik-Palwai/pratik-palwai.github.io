// Highlight the nav link for the section currently in view
const sections = document.querySelectorAll(".page-section");
const navLinks = document.querySelectorAll("nav a");

function setActiveLink() {
  let currentId = sections[0]?.id;

  for (const section of sections) {
    if (section.getBoundingClientRect().top <= 120) {
      currentId = section.id;
    }
  }

  // If scrolled to the bottom of the page, highlight the last section
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 50) {
    currentId = sections[sections.length - 1].id;
  }

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
  });
}

window.addEventListener("scroll", setActiveLink, { passive: true });
window.addEventListener("load", () => {
  setActiveLink();
});