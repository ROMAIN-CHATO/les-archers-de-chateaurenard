/* Affichage automatique des documents gérés depuis Pages CMS */
(() => {
  const pagePrefix = (() => {
    const path = window.location.pathname;
    const known = ["/mandats.html", "/departs.html", "/resultats.html"];
    const suffix = known.find(s => path.endsWith(s));
    return suffix ? path.slice(0, -suffix.length) : "";
  })();

  const publicUrl = (value) => {
    if (!value) return "";
    const path = String(value);
    if (path.indexOf("://") > 0) return path;
    const cleanPath = path.startsWith("/") ? path.slice(1) : path;
    return pagePrefix + "/" + cleanPath;
  };

  const formatDate = (value) => {
    if (!value) return "";
    const date = new Date(value + "T12:00:00");
    return Number.isNaN(date.getTime()) ? value : new Intl.DateTimeFormat("fr-FR").format(date);
  };

  const addText = (parent, tag, className, value) => {
    if (!value) return;
    const node = document.createElement(tag);
    if (className) node.className = className;
    node.textContent = value;
    parent.appendChild(node);
  };

  async function render(kind, targetId, emptyMessage) {
    const target = document.getElementById(targetId);
    if (!target) return;
    try {
      const response = await fetch("content/" + kind + ".json", { cache: "no-store" });
      if (!response.ok) throw new Error("Fichier indisponible");
      const data = await response.json();
      const items = Array.isArray(data[kind]) ? data[kind] : [];
      target.replaceChildren();

      if (!items.length) {
        addText(target, "p", "notice", emptyMessage);
        return;
      }

      items.slice().sort((a, b) => String(b.date || "").localeCompare(String(a.date || ""))).forEach(item => {
        const card = document.createElement("article");
        card.className = "card";
        addText(card, "h3", "", item.titre || "Document du club");
        const meta = [formatDate(item.date), item.lieu].filter(Boolean).join(" · ");
        addText(card, "p", "document-meta", meta);
        addText(card, "p", "", item.description || "");
        if (item.fichier) {
          const link = document.createElement("a");
          link.className = "button";
          link.href = publicUrl(item.fichier);
          link.target = "_blank";
          link.rel = "noopener";
          link.textContent = "Consulter le PDF";
          card.appendChild(link);
        }
        target.appendChild(card);
      });
    } catch (error) {
      addText(target, "p", "notice", "Les documents ne peuvent pas être chargés pour le moment.");
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    render("mandats", "mandats-list", "Aucun mandat n’est publié pour le moment.");
    render("departs", "departs-list", "Aucune liste de départ n’est publiée pour le moment.");
    render("resultats", "resultats-list", "Aucun résultat n’est publié pour le moment.");
  });
})();
