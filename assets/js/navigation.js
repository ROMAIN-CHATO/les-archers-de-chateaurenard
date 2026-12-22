/* Menu centralisé : les rubriques se modifient dans Pages CMS */
document.addEventListener("DOMContentLoaded", async () => {
  const list = document.querySelector("#main-navigation .main-menu");
  if (!list) return;
  try {
    const response = await fetch("content/navigation.json", { cache: "no-store" });
    if (!response.ok) return;
    const data = await response.json();
    if (!Array.isArray(data.items)) return;

    const makeLink = (item) => {
      const link = document.createElement("a");
      link.href = item.url || "#";
      link.textContent = item.label || "Rubrique";
      return link;
    };

    const fragment = document.createDocumentFragment();
    data.items.forEach(item => {
      const li = document.createElement("li");
      const children = Array.isArray(item.children) ? item.children : [];
      if (children.length) {
        li.className = "has-dropdown";
        const parentLink = makeLink(item);
        parentLink.setAttribute("aria-haspopup", "true");
        parentLink.setAttribute("aria-expanded", "false");
        const arrow = document.createElement("span");
        arrow.setAttribute("aria-hidden", "true");
        arrow.textContent = " ▾";
        parentLink.appendChild(arrow);
        li.appendChild(parentLink);
        const submenu = document.createElement("ul");
        submenu.className = "dropdown";
        children.forEach(child => {
          const childLi = document.createElement("li");
          childLi.appendChild(makeLink(child));
          submenu.appendChild(childLi);
        });
        li.appendChild(submenu);
      } else {
        li.appendChild(makeLink(item));
      }
      fragment.appendChild(li);
    });
    list.replaceChildren(fragment);

    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    list.querySelectorAll("a").forEach(link => {
      if (link.getAttribute("href") === currentPage) link.classList.add("active");
    });
    list.querySelectorAll(".has-dropdown > a").forEach(link => {
      link.addEventListener("click", event => {
        if (window.matchMedia("(max-width: 900px)").matches) {
          const parent = link.parentElement;
          const open = parent.classList.toggle("open");
          link.setAttribute("aria-expanded", String(open));
          if (!link.dataset.visited || !open) {
            event.preventDefault();
            link.dataset.visited = open ? "yes" : "";
          }
        }
      });
    });
  } catch (error) {
    // En cas d’indisponibilité du fichier, le menu HTML existant reste visible.
  }
});
