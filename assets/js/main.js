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
        // Premier toucher : ouvrir le sous-menu. Second toucher : suivre le lien.
        if (!parent.classList.contains("open")) {
          event.preventDefault();
          parent.classList.add("open");
          link.setAttribute("aria-expanded", "true");
        }
      }
    });
  });

  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("#main-navigation a").forEach((link) => {
    if (link.getAttribute("href") === currentPage) link.classList.add("active");
  });
});
