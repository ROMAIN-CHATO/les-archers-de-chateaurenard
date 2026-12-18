document.addEventListener("DOMContentLoaded", () => {
  // 1. Année automatique dans le pied de page
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Lien actif dans la navigation selon la page courante
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("nav a").forEach((link) => {
    const href = link.getAttribute("href");
    if (href === currentPage) {
      link.classList.add("active");
    }
  });

  // 3. Lightbox simple pour les images de la galerie (sur galerie.html)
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
});
