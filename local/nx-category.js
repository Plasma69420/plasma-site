/* Category page (a game's software list, or every product) in the Divine layout: breadcrumb, centred title, two chips,
   "Available products" and a grid of product cards (image, status badge, name, From price, Buy Now). */
(() => {
  const main = document.querySelector("main"); if (!main || document.querySelector(".dv-store")) return;
  document.body.classList.add("nx-store-landing");
  const gameOf = p => p.account ? "Fortnite Accounts" : p.game === "Spoofer" ? "HWID Spoofer" : p.game;
  const slugify = s => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const qs = new URLSearchParams(location.search), cat = qs.get("category");
  const list = CONFIG.products.filter(p => !cat || slugify(gameOf(p)) === cat);
  const gname = cat ? (list[0] ? gameOf(list[0]) : cat.replace(/-/g, " ")) : "";
  const title = !cat ? ["All", "Software"] : gname === "HWID Spoofer" ? ["HWID", "Spoofers"] : [gname, "Software"];
  const from = p => { const ps = (p.plans || []).filter(x => x.p).map(x => x.p); return ps.length ? Math.min(...ps) : null; };
  const sec = document.createElement("div"); sec.className = "dv-store";
  sec.innerHTML = `<div class="dv-cat">
    <nav class="dv-crumb" aria-label="Breadcrumb"><a href="/">Home</a><span>&rsaquo;</span><a href="/products">Store</a><span>&rsaquo;</span><b>${esc(title.join(" "))}</b></nav>
    <div class="dv-pheader"><h1>${esc(title[0])} <span>${esc(title[1])}</span></h1><p>Choose your software. <a href="#dvCards">Get ready to play.</a></p>
      <div class="dv-pchips"><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m13 2-9 12h7l-1 8 9-12h-7z"/></svg>Instant delivery</span><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v5H5a1 1 0 0 1-1-1zM20 14h-3v5h2a1 1 0 0 0 1-1z"/></svg>24/7 Support</span></div></div>
    <div class="dv-chead"><h2>Available products</h2><a href="/status">Check product status &rarr;</a></div>
    <div class="dv-cgrid" id="dvCards"></div></div>`;
  main.prepend(sec);
  const draw = live => {
    document.getElementById("dvCards").innerHTML = list.map(p => {
      const f = from(p), unreleased = p.dev && p.plans && p.plans.every(x => !x.p);
      return `<a class="dv-pc" href="/${p.slug}"><div class="im"><img src="${p.img}" alt="${esc(p.name)}" loading="eager"><span class="av${unreleased ? " soon" : ""}"><i></i>${unreleased ? "Coming soon" : "Available"}</span></div>
        <div class="bd"><h3>${esc(p.name)}</h3>${f != null ? `<div class="fr"><small>FROM</small><b>${money(f)} USD</b></div>` : `<div class="fr"><small>COMING SOON</small></div>`}<span class="nx-btn p"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h16l-1.2 11.2a2 2 0 0 1-2 1.8H7.2a2 2 0 0 1-2-1.8z"/><path d="M8.5 8V6.5a3.5 3.5 0 0 1 7 0V8"/></svg>${unreleased ? "View" : "Buy Now"}</span></div></a>`;
    }).join("") || `<p class="dv-snote">No products here yet.</p>`;
  };
  draw({});
})();
