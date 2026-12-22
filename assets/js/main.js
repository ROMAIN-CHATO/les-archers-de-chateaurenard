/* Navigation commune à toutes les pages du site */
document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const toggle = document.querySelector(".menu-toggle");
  const navigation = document.querySelector("#main-navigation");

  if (toggle && navigation) {
    toggle.addEventListener("click", () => {
      const open = navigation.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
    });
  }

  document.querySelectorAll(".has-dropdown > a").forEach((link) => {
    link.addEventListener("click", (event) => {
      if (window.matchMedia("(max-width: 900px)").matches) {
        const parent = link.parentElement;
        const open = parent.classList.toggle("open");
        link.setAttribute("aria-expanded", String(open));
        // Le premier toucher ouvre le sous-menu ; le lien parent reste accessible ensuite.
        if (!link.dataset.visited || !open) {
          event.preventDefault();
          link.dataset.visited = open ? "yes" : "";
        }
      }
    });
  });

  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("#main-navigation a").forEach((link) => {
    if (link.getAttribute("href") === currentPage) link.classList.add("active");
  });
});

/* Chargeur des contenus modifiables depuis Pages CMS */
(() => {
  if (document.querySelector('script[data-pages-content="loaded"]')) return;
  const script = document.createElement("script");
  script.src = "assets/js/pages-content.js";
  script.dataset.pagesContent = "loaded";
  document.head.appendChild(script);
})();
