/* ==========================================================================
   SCRIPT PRINCIPAL DU SITE — LES ARCHERS DE CHÂTEAURENARD
   Ajoute les petits automatismes sans base de données :
   1. Année à jour dans le pied de page
   2. Mise en surbrillance du lien actif dans le menu
   3. Zoom plein écran (lightbox) sur les photos de la galerie
   4. Ouverture des menus déroulants au clic/toucher sur téléphone et tablette
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  /* ------------------------------------------------------------------------
     1. ANNÉE AUTOMATIQUE DANS LE PIED DE PAGE
     Remplace le contenu de <span id="year"></span> par l'année en cours.
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* ------------------------------------------------------------------------
     2. LIEN ACTIF DANS LA NAVIGATION
     Compare le nom du fichier courant (ex. index.html) avec les liens du menu
     pour ajouter la classe "active" (fond orange).
     ------------------------------------------------------------------------ */
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("nav > ul > li > a").forEach((link) => {
    const href = link.getAttribute("href");
    if (href === currentPage) {
      link.classList.add("active");
    }
  });

  /* ------------------------------------------------------------------------
     3. LIGHTBOX (ZOOM PLEIN ÉCRAN SUR LES PHOTOS)
     Crée un fond sombre au clic sur une image de .gallery-item.
     Fermeture par clic sur le fond ou touche Échap.
     ------------------------------------------------------------------------ */
  const galleryImages = document.querySelectorAll(".gallery-item img");
  if (galleryImages.length > 0) {
    const backdrop = document.createElement("div");
    backdrop.style.cssText = [
      "position:fixed",
      "inset:0",
      "background:rgba(11,25,44,0.92)",
      "display:none",
      "align-items:center",
      "justify-content:center",
      "padding:1.5rem",
      "z-index:200",
      "cursor:zoom-out"
    ].join(";");

    const fullImg = document.createElement("img");
    fullImg.style.cssText = [
      "max-width:95vw",
      "max-height:88vh",
      "border-radius:10px",
      "box-shadow:0 20px 50px rgba(0,0,0,0.5)",
      "border:3px solid #f97316"
    ].join(";");

    backdrop.appendChild(fullImg);
    document.body.appendChild(backdrop);

    const closeLightbox = () => {
      backdrop.style.display = "none";
      fullImg.src = "";
    };

    backdrop.addEventListener("click", closeLightbox);
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && backdrop.style.display === "flex") {
        closeLightbox();
      }
    });

    galleryImages.forEach((img) => {
      img.style.cursor = "zoom-in";
      img.addEventListener("click", () => {
        fullImg.src = img.currentSrc || img.src;
        fullImg.alt = img.alt || "Photo de la galerie";
        backdrop.style.display = "flex";
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. MENUS DÉROULANTS SUR MOBILE / ÉCRAN ÉTROIT
     Sur ordinateur, le survol (CSS :hover) suffit.
     Sur écran <= 900px, le premier clic ouvre/ferme le sous-menu au lieu de
     quitter immédiatement la page.
     ------------------------------------------------------------------------ */
  const dropdownTriggers = document.querySelectorAll("nav li.has-dropdown > a");

  dropdownTriggers.forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      const parent = trigger.parentElement;
      const isSmallScreen = window.matchMedia("(max-width: 900px)").matches;

      if (isSmallScreen && parent) {
        event.preventDefault();

        // Ferme les autres menus déroulants ouverts pour garder l'écran propre
        document.querySelectorAll("nav li.has-dropdown.open").forEach((openItem) => {
          if (openItem !== parent) {
            openItem.classList.remove("open");
          }
        });

        parent.classList.toggle("open");
      }
    });
  });

  // Ferme les menus déroulants si l'utilisateur touche en dehors de la navigation
  document.addEventListener("click", (event) => {
    if (!event.target.closest("nav")) {
      document.querySelectorAll("nav li.has-dropdown.open").forEach((openItem) => {
        openItem.classList.remove("open");
      });
    }
  });
});
