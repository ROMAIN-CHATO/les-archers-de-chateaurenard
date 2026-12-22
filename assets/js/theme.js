(function () {
  const defaults = {
    navy: "#0b2348", orange: "#f58216", bg: "#f5f7fa",
    brandSize: 52, menuSize: 14, contentWidth: 1160,
    headerHeight: 82, radius: 12, logo: ""
  };
  function apply(s) {
    const root = document.documentElement;
    root.style.setProperty("--navy", s.navy || defaults.navy);
    root.style.setProperty("--orange", s.orange || defaults.orange);
    root.style.setProperty("--bg", s.bg || defaults.bg);
    root.style.setProperty("--brand-size", (Number(s.brandSize) || defaults.brandSize) + "px");
    root.style.setProperty("--menu-size", (Number(s.menuSize) || defaults.menuSize) + "px");
    root.style.setProperty("--content-width", (Number(s.contentWidth) || defaults.contentWidth) + "px");
    root.style.setProperty("--header-height", (Number(s.headerHeight) || defaults.headerHeight) + "px");
    root.style.setProperty("--card-radius", (Number(s.radius) || defaults.radius) + "px");
    if (s.logo) {
      document.querySelectorAll(".brand").forEach(function (brand) {
        let img = brand.querySelector("img.club-logo");
        if (!img) {
          img = document.createElement("img");
          img.className = "club-logo";
          img.alt = "Logo du club";
          const mark = brand.querySelector(".brand-mark");
          if (mark) mark.replaceWith(img); else brand.prepend(img);
        }
        img.src = s.logo;
      });
    }
  }
  fetch("content/theme-settings.json", { cache: "no-store" })
    .then(r => r.ok ? r.json() : defaults)
    .then(apply).catch(() => apply(defaults));
})();