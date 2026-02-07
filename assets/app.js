document.querySelectorAll(".nav-section > button").forEach((btn) => {
  btn.addEventListener("click", () => {
    const section = btn.parentElement;
    const items = btn.nextElementSibling;

    if (!items || !items.classList.contains("nav-items")) return;

    const isOpen = items.style.display === "block";

    // Ferme les sections au même niveau
    const parent = section.parentElement;
    parent.querySelectorAll(":scope > .nav-section").forEach((other) => {
      if (other !== section) {
        other.classList.remove("open");
        const otherItems = other.querySelector(":scope > .nav-items");
        if (otherItems) otherItems.style.display = "none";
      }
    });

    // Toggle
    items.style.display = isOpen ? "none" : "block";
    section.classList.toggle("open", !isOpen);
  });
});

// Ouvre automatiquement le menu actif
window.addEventListener("DOMContentLoaded", () => {
  const activeLink = document.querySelector(".nav-link.active");
  if (!activeLink) return;

  let el = activeLink.parentElement;
  while (el) {
    if (el.classList && el.classList.contains("nav-section")) {
      el.classList.add("open");
      const items = el.querySelector(":scope > .nav-items");
      if (items) items.style.display = "block";
    }
    el = el.parentElement;
  }
});
const toggle = document.querySelector('.menu-toggle');

if (toggle) {
  toggle.addEventListener('click', () => {
    document.body.classList.toggle('menu-open');
  });

  // fermer si on clique un lien
  document.querySelectorAll('.sidebar a').forEach(a => {
    a.addEventListener('click', () => document.body.classList.remove('menu-open'));
  });
  document.querySelectorAll('.sidebar a').forEach(a => {
  a.addEventListener('click', () => {
    document.body.classList.remove('menu-open');

    // referme les sections (optionnel mais propre sur mobile)
    document.querySelectorAll('.nav-section').forEach(sec => sec.classList.remove('open'));
    document.querySelectorAll('.nav-items').forEach(items => items.style.display = 'none');
  });
});


  // fermer si on clique le voile
  document.addEventListener('click', (e) => {
    if (!document.body.classList.contains('menu-open')) return;
    const sidebar = document.querySelector('.sidebar');
    const clickedOutside = sidebar && !sidebar.contains(e.target) && !toggle.contains(e.target);
    if (clickedOutside) document.body.classList.remove('menu-open');
  });
}
window.addEventListener('resize', () => {
  if (window.innerWidth > 900) document.body.classList.remove('menu-open');
});
