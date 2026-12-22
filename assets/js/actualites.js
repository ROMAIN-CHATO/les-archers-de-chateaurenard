/* Actualités du club publiées depuis Pages CMS */
document.addEventListener("DOMContentLoaded", async () => {
  const target = document.getElementById("actualites-list");
  if (!target) return;
  const basePath = window.location.pathname.endsWith("/")
    ? window.location.pathname.slice(0, -1)
    : window.location.pathname.slice(0, window.location.pathname.lastIndexOf("/"));
  const assetUrl = value => {
    if (!value) return "";
    const path = String(value);
    if (path.indexOf("://") > 0) return path;
    return basePath + "/" + (path.startsWith("/") ? path.slice(1) : path);
  };
  try {
    const response = await fetch("content/actualites.json", { cache: "no-store" });
    if (!response.ok) throw new Error("Actualités indisponibles");
    const data = await response.json();
    const articles = Array.isArray(data.actualites) ? data.actualites : [];
    target.replaceChildren();
    if (!articles.length) {
      const empty = document.createElement("p");
      empty.className = "notice";
      empty.textContent = "Les actualités du club seront publiées ici.";
      target.appendChild(empty);
      return;
    }
    articles.slice().sort((a,b) => String(b.date || "").localeCompare(String(a.date || ""))).forEach(article => {
      const card = document.createElement("article");
      card.className = "card";
      if (article.image) {
        const image = document.createElement("img");
        image.src = assetUrl(article.image);
        image.alt = article.titre || "Actualité du club";
        image.loading = "lazy";
        image.style.width = "100%";
        image.style.height = "auto";
        image.style.borderRadius = "12px";
        card.appendChild(image);
      }
      const title = document.createElement("h3");
      title.textContent = article.titre || "Actualité du club";
      card.appendChild(title);
      if (article.date) {
        const date = document.createElement("p");
        date.className = "document-meta";
        const parsed = new Date(article.date + "T12:00:00");
        date.textContent = Number.isNaN(parsed.getTime()) ? article.date : new Intl.DateTimeFormat("fr-FR").format(parsed);
        card.appendChild(date);
      }
      if (article.texte) {
        const body = document.createElement("p");
        body.style.whiteSpace = "pre-line";
        body.textContent = article.texte;
        card.appendChild(body);
      }
      target.appendChild(card);
    });
  } catch (error) {
    const message = document.createElement("p");
    message.className = "notice";
    message.textContent = "Les actualités ne peuvent pas être chargées pour le moment.";
    target.appendChild(message);
  }
});
