/* Pages du club : contenus éditables depuis Pages CMS */
(() => {
  const base = location.pathname.endsWith("/") ? location.pathname.slice(0,-1) : location.pathname.slice(0,location.pathname.lastIndexOf("/"));
  const asset = value => {
    if (!value) return "";
    const s=String(value);
    return s.includes("://") ? s : base+"/"+s.replace(/^\//,"");
  };
  const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;};
  const markdown=(value)=>{
    const box=el("div");
    const escapeHtml=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
    const inline=s=>escapeHtml(s)
      .replace(/!\[([^\]]*)\]\(([^)]+)\)/g,(_,alt,url)=>{const src=asset(url);return '<img src="'+escapeHtml(src)+'" alt="'+escapeHtml(alt)+'" loading="lazy" style="max-width:100%;height:auto;border-radius:10px">';})
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g,(_,label,url)=>{const safe=/^(https?:|mailto:|\/|[a-z0-9._-]+\.html)/i.test(url)?url:"#";return '<a href="'+escapeHtml(safe)+'">'+label+'</a>';})
      .replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>")
      .replace(/\*(.+?)\*/g,"<em>$1</em>");
    let inList=false;
    String(value||"").split("\n").forEach(line=>{
      const trimmed=line.trim();
      if(!trimmed){if(inList){box.insertAdjacentHTML("beforeend","</ul>");inList=false;}return;}
      if(/^[-*] /.test(trimmed)){
        if(!inList){box.insertAdjacentHTML("beforeend","<ul>");inList=true;}
        box.insertAdjacentHTML("beforeend","<li>"+inline(trimmed.slice(2))+"</li>");
      }else{
        if(inList){box.insertAdjacentHTML("beforeend","</ul>");inList=false;}
        const heading=trimmed.match(/^(#{1,3})\s+(.+)$/);
        const tag=heading?"h"+Math.min(3,Number(heading[1].length)+1):"p";
        box.insertAdjacentHTML("beforeend","<"+tag+">"+inline(heading?heading[2]:trimmed)+"</"+tag+">");
      }
    });
    if(inList)box.insertAdjacentHTML("beforeend","</ul>");
    return box;
  };
  const link=(label,url)=>{const a=el("a","button",label||"En savoir plus");a.href=url||"#";return a;};
  function renderSection(main,s){
    if(s.type==="notice"){const n=el("div","notice");n.appendChild(markdown(s.body));main.appendChild(n);return;}
    if(s.type==="text"){if(s.heading)main.appendChild(el("h2","",s.heading));main.appendChild(markdown(s.body));return;}
    if(s.type==="button"){main.appendChild(link(s.label,s.url));return;}
    if(s.type==="table"){
      if(s.heading)main.appendChild(el("h2","",s.heading));
      const wrap=el("div","table-wrap"),table=el("table"),thead=el("thead"),tr=el("tr");
      [s.col1_label||"Fonction",s.col2_label||"Nom"].forEach(t=>tr.appendChild(el("th","",t)));
      thead.appendChild(tr);table.appendChild(thead);const tbody=el("tbody");
      (s.rows||[]).forEach(r=>{const row=el("tr");row.appendChild(el("td","",r.col1||""));row.appendChild(el("td","",r.col2||""));tbody.appendChild(row);});
      table.appendChild(tbody);wrap.appendChild(table);main.appendChild(wrap);return;
    }
    if(s.type==="cards"){
      const grid=el("div","grid");
      (s.cards||[]).forEach(c=>{
        const card=el("article","card");
        if(c.image){const img=el("img");img.src=asset(c.image);img.alt=c.title||"Photo du club";img.loading="lazy";img.style.width="100%";img.style.borderRadius="10px";card.appendChild(img);}
        if(c.title)card.appendChild(el("h3","",c.title));
        if(c.text)card.appendChild(markdown(c.text));
        if(c.link_label&&c.link_url)card.appendChild(link(c.link_label,c.link_url));
        grid.appendChild(card);
      });
      main.appendChild(grid);return;
    }
    if(s.type==="gallery"){
      if(s.heading)main.appendChild(el("h2","",s.heading));
      const grid=el("div","grid");
      (s.photos||[]).forEach(p=>{
        const card=el("figure","card"),img=el("img");
        img.src=asset(p.image);img.alt=p.caption||"Photo des Archers de Châteaurenard";img.loading="lazy";img.style.width="100%";img.style.height="auto";img.style.borderRadius="10px";card.appendChild(img);
        if(p.caption)card.appendChild(el("figcaption","",p.caption));grid.appendChild(card);
      });
      if(!(s.photos||[]).length)grid.appendChild(el("div","placeholder","Ajoutez des photos depuis le CMS pour compléter cette galerie."));
      main.appendChild(grid);
    }
  }
  const init=async()=>{
    try{
      const response=await fetch("content/pages.json",{cache:"no-store"});if(!response.ok)return;
      const data=await response.json(),slug=location.pathname.split("/").pop()||"index.html";
      const page=(data.pages||[]).find(p=>p.slug===slug);if(!page)return;
      const main=document.querySelector("main");if(!main)return;
      const h1=main.querySelector("h1");if(h1)h1.textContent=page.title||h1.textContent;
      const lead=main.querySelector(".lead");if(lead)lead.textContent=page.lead||lead.textContent;
      if(page.mode==="intro")return;
      if(page.mode==="home"){
        const hero=document.querySelector(".hero");
        if(hero){const eyebrow=hero.querySelector(".eyebrow"),title=hero.querySelector("h1"),intro=hero.querySelector("p");if(eyebrow&&page.eyebrow)eyebrow.textContent=page.eyebrow;if(title&&page.title)title.textContent=page.title;if(intro&&page.lead)intro.textContent=page.lead;}
        const sections=page.sections||[];
        const cards=sections.find(s=>s.type==="cards");
        const oldGrid=document.querySelector(".portal > div > .grid");
        if(cards&&oldGrid){const holder=el("div");renderSection(holder,cards);if(holder.firstElementChild)oldGrid.replaceWith(holder.firstElementChild);}
        const info=sections.find(s=>s.type==="homeinfo");
        const aside=document.querySelector(".portal > aside");
        if(info&&aside){const head=aside.querySelector(".section-head"),body=aside.querySelector(".section-body");if(head)head.textContent=info.heading||"Infos pratiques";if(body){body.replaceChildren();if(info.body)body.appendChild(markdown(info.body));if(info.label&&info.url)body.appendChild(link(info.label,info.url));}}
        const notice=sections.find(s=>s.type==="notice");
        const oldNotice=aside&&aside.querySelector(".notice");
        if(notice&&oldNotice){oldNotice.replaceChildren();oldNotice.appendChild(markdown(notice.body));}
        return;
      }
      main.replaceChildren();
      main.appendChild(el("h1","page-title",page.title||""));
      if(page.lead)main.appendChild(el("p","lead",page.lead));
      (page.sections||[]).forEach(s=>{
        if(s.anchor){const heading=el("h2","",s.heading||"");heading.id=s.anchor;main.appendChild(heading);if(s.body)main.appendChild(markdown(s.body));}
        else renderSection(main,s);
      });
    }catch(e){/* Le contenu HTML initial reste disponible en cas d'erreur de chargement. */}
  };
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
