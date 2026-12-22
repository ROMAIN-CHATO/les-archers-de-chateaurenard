/* Pages du club : contenus éditables depuis Pages CMS.
   Le HTML d'origine sert de solution de secours si le JSON est indisponible. */
(() => {
  const el = (tag, cls, value) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (value !== undefined) node.textContent = value;
    return node;
  };
  const array = value => Array.isArray(value) ? value.filter(v => v && typeof v === "object") : [];
  function safeUrl(value, image = false) {
    if (!value) return "";
    try {
      const url = new URL(String(value).trim(), document.baseURI);
      return (image ? ["http:", "https:"] : ["http:", "https:", "mailto:", "tel:"]).includes(url.protocol)
        ? url.href : "";
    } catch { return ""; }
  }
  function asset(value) {
    return safeUrl(value, true);
  }
  function inline(parent, value) {
    // Crée des nœuds DOM plutôt que d'insérer du HTML issu du CMS.
    const re = /(!?)\[([^\]]*)\]\(([^)]+)\)|\*\*([^*]+)\*\*|__([^_]+)__|\*([^*]+)\*|_([^_]+)_|`([^`]+)`/g;
    const source = String(value || "");
    let last = 0;
    for (const m of source.matchAll(re)) {
      parent.append(document.createTextNode(source.slice(last, m.index)));
      if (m[3] !== undefined) {
        const url = m[1] ? asset(m[3]) : safeUrl(m[3]);
        if (url && m[1]) {
          const img = el("img");
          img.src = url; img.alt = m[2]; img.loading = "lazy";
          img.style.cssText = "max-width:100%;height:auto;border-radius:10px";
          parent.append(img);
        } else if (url) {
          const a = el("a", "", m[2]);
          a.href = url; parent.append(a);
        } else parent.append(document.createTextNode(m[2]));
      } else {
        const strong = m[4] ?? m[5], emphasis = m[6] ?? m[7];
        parent.append(el(strong !== undefined ? "strong" : emphasis !== undefined ? "em" : "code",
          "", strong ?? emphasis ?? m[8]));
      }
      last = m.index + m[0].length;
    }
    parent.append(document.createTextNode(source.slice(last)));
  }
  function markdown(value) {
    const box = el("div", "cms-text");
    let list = null;
    String(value || "").split(/\r?\n/).forEach(line => {
      const trimmed = line.trim();
      if (!trimmed) { list = null; return; }
      const item = trimmed.match(/^([-*+] |\d+\. )(.+)$/);
      if (item) {
        const type = /^\d/.test(item[1]) ? "OL" : "UL";
        if (!list || list.tagName !== type) {
          list = el(type.toLowerCase()); box.append(list);
        }
        const li = el("li"); inline(li, item[2]); list.append(li);
      } else {
        list = null;
        const heading = trimmed.match(/^(#{1,3})\s+(.+)$/);
        const block = el(heading ? (heading[1].length === 1 ? "h2" : "h3") : "p");
        inline(block, heading ? heading[2] : trimmed); box.append(block);
      }
    });
    return box;
  }
  window.renderCmsText = markdown;
  function link(label, url) {
    const a = el("a", "button", label || "En savoir plus");
    const href = safeUrl(url);
    if (href) a.href = href;
    return a;
  }
  function photo(value, alt) {
    const src = asset(value);
    if (!src) return null;
    const img = el("img");
    img.src = src; img.alt = alt; img.loading = "lazy";
    img.style.cssText = "width:100%;height:auto;border-radius:10px";
    return img;
  }
  function renderSection(parent, s) {
    if (s.heading || s.anchor) {
      const h = el("h2", "", s.heading || "");
      if (s.anchor) h.id = String(s.anchor).replace(/^#/, "");
      parent.append(h);
    }
    if (s.type === "notice") {
      const n = el("div", "notice"); n.append(markdown(s.body)); parent.append(n);
    } else if (s.type === "text") {
      parent.append(markdown(s.body));
    } else if (s.type === "button") {
      parent.append(link(s.label, s.url));
    } else if (s.type === "table") {
      const wrap = el("div", "table-wrap"), table = el("table"), thead = el("thead"), tr = el("tr");
      [s.col1_label || "Fonction", s.col2_label || "Nom"].forEach(t => tr.append(el("th", "", t)));
      thead.append(tr); table.append(thead);
      const tbody = el("tbody");
      array(s.rows).forEach(r => {
        const row = el("tr"); row.append(el("td", "", r.col1 || ""), el("td", "", r.col2 || ""));
        tbody.append(row);
      });
      table.append(tbody); wrap.append(table); parent.append(wrap);
    } else if (s.type === "cards") {
      const grid = el("div", "grid");
      array(s.cards).forEach(c => {
        const card = el("article", "card"), img = photo(c.image, c.title || "Photo du club");
        if (img) card.append(img);
        if (c.title) card.append(el("h3", "", c.title));
        if (c.text) card.append(markdown(c.text));
        if (c.link_label && c.link_url) card.append(link(c.link_label, c.link_url));
        grid.append(card);
      });
      parent.append(grid);
    } else if (s.type === "gallery") {
      const grid = el("div", "grid");
      array(s.photos).forEach(p => {
        const img = photo(p.image, p.caption || "Photo des Archers de Châteaurenard");
        if (!img) return;
        const card = el("figure", "card");
        card.append(img);
        if (p.caption) card.append(el("figcaption", "", p.caption));
        grid.append(card);
      });
      if (!grid.children.length) grid.append(el("div", "placeholder", "Les photos seront publiées prochainement."));
      parent.append(grid);
    } else if (s.body) {
      parent.append(markdown(s.body));
    }
  }
  function setText(node, value) {
    if (node && typeof value === "string") node.textContent = value;
  }
  async function init() {
    try {
      const response = await fetch("content/pages.json", {cache: "no-store"});
      if (!response.ok) return;
      const data = await response.json();
      const last = location.pathname.split("/").filter(Boolean).pop() || "index.html";
      const slug = last.endsWith(".html") ? last : last + ".html";
      const page = array(data.pages).find(p => p.slug === slug)
        || (location.pathname.endsWith("/") ? array(data.pages).find(p => p.slug === "index.html") : null);
      const main = document.querySelector("main");
      if (!page || !main) return;
      const sections = array(page.sections);
      const isHome = page.slug === "index.html";
      const isSpecial = ["mandats.html", "departs.html", "resultats.html", "inscriptions.html"].includes(page.slug);
      if (isHome) {
        const hero = document.querySelector(".hero");
        if (hero) {
          setText(hero.querySelector(".eyebrow"), page.eyebrow);
          setText(hero.querySelector("h1"), page.title);
          setText(hero.querySelector("p"), page.lead);
        }
        const cards = sections.find(s => s.type === "cards");
        const oldGrid = document.querySelector(".portal > div > .grid");
        if (cards && oldGrid) {
          const holder = document.createDocumentFragment();
          renderSection(holder, cards); oldGrid.replaceWith(holder);
        }
        const info = sections.find(s => s.type === "homeinfo");
        const aside = document.querySelector(".portal > aside");
        if (info && aside) {
          setText(aside.querySelector(".section-head"), info.heading || "Infos pratiques");
          const body = aside.querySelector(".section-body");
          if (body) {
            body.replaceChildren(markdown(info.body));
            if (info.label && info.url) body.append(link(info.label, info.url));
          }
        }
        const notice = sections.find(s => s.type === "notice");
        const oldNotice = aside?.querySelector(".notice");
        if (notice && oldNotice) oldNotice.replaceChildren(markdown(notice.body));
      } else if (isSpecial || page.mode === "intro") {
        // Préserve systématiquement les listes de documents et le formulaire.
        setText(main.querySelector("h1"), page.title);
        setText(main.querySelector(".lead"), page.lead);
      } else {
        const fragment = document.createDocumentFragment();
        fragment.append(el("h1", "page-title", page.title || main.querySelector("h1")?.textContent.trim() || ""));
        if (page.lead) fragment.append(el("p", "lead", page.lead));
        sections.forEach(s => renderSection(fragment, s));
        main.replaceChildren(fragment);
        if (location.hash) {
          try { document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView(); } catch {}
        }
      }
      if (page.title) document.title = isHome ? page.title : page.title + " — Les Archers de Châteaurenard";
    } catch (error) {
      console.warn("Contenu CMS momentanément indisponible.", error);
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
