/* Navigation et petits comportements du site */

document.addEventListener("DOMContentLoaded", () => {
  // Année automatique dans le pied de page.
  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // Ouverture et fermeture du menu mobile.
  const menuToggle = document.querySelector(".menu-toggle");
  const navigation = document.querySelector("nav");

  if (menuToggle && navigation) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navigation.classList.toggle("open");

      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Fermer le menu" : "Ouvrir le menu"
      );
    });
  }

  // Sur téléphone, les sous-menus s'ouvrent au toucher.
  document.querySelectorAll(".has-dropdown > a").forEach((link) => {
    link.addEventListener("click", (event) => {
      if (window.matchMedia("(max-width: 850px)").matches) {
        event.preventDefault();

        const parent = link.parentElement;
        const isOpen = parent.classList.toggle("open");

        link.setAttribute("aria-expanded", String(isOpen));
      }
    });
  });

  // Met en évidence la page actuellement visitée.
  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  document.querySelectorAll("nav a").forEach((link) => {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("active");
    }
  });
});
