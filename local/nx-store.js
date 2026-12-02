/* Store landing (the /products page with no category): hero + search + stats, a "Store Products" panel of game banners,
   a stats strip and the community chips. Choosing a game goes on to the normal product list (/products?category=...).
   Loaded by nx-layout.js only when the page is /products without ?category= or ?all=. */
(() => {
  const main = document.querySelector("main"); if (!main || document.querySelector(".dv-store")) return;
  document.body.classList.add("nx-store-landing");
  const gameOf = p => p.account ? "Fortnite Accounts" : p.game === "Spoofer" ? "HWID Spoofer" : p.game;
  const slugify = s => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  // [name, art, product slug | category]; banners where they exist, the store's own card art for the rest
  const TILES = [
    ["HWID Spoofers", "/local/banners/strive-hwid-spoofers.jpg", { cat: "HWID Spoofer" }],
    ["Fortnite", "/local/banners/strive-fortnite.jpg", { cat: "Fortnite" }],
    ["Rust", "/local/banners/strive-rust.jpg", { cat: "Rust" }],
    ["Rob Run", "/local/banners/strive-rob-run.jpg", "rob-run"],
    ["Arc Raiders", "/local/banners/strive-arc-raiders.jpg", "arc-raiders"],
    ["Wardogs", "/local/banners/strive-wardogs.jpg", "wardogs"],
    ["Apex Legends", "/local/banners/strive-apex-legends.jpg", "apex-legends"],
    ["Valorant", "/local/banners/strive-valorant.jpg", "valorant"]
  ];
  const listFor = t => typeof t[2] === "string" ? CONFIG.products.filter(p => p.slug === t[2]) : CONFIG.products.filter(p => gameOf(p) === t[2].cat);
  const hrefFor = (t, list) => typeof t[2] === "string" ? "/" + t[2] : list.length === 1 ? "/" + list[0].slug : "/products?category=" + slugify(t[2].cat);
  const live = CONFIG.products.filter(p => !p.soon && !p.dev).length;
  const draw = () => TILES.map(t => { const l = listFor(t); return `<a class="dv-gt" href="${hrefFor(t, l)}" aria-label="${esc(t[0])}"><img src="${t[1]}" alt="${esc(t[0])}" loading="eager"></a>`; }).join("");

  const sec = document.createElement("div"); sec.className = "dv-store";
  sec.innerHTML = `
  <section class="dv-shero"><div class="dv-in">
    <h1>Game tools store<span>Browse by game</span></h1>
    <form class="dv-find" id="stFind" role="search" autocomplete="off"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input type="search" placeholder="Search your game..." aria-label="Search your game"><button type="submit" aria-label="Search"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></form>
    <div class="dv-stats"><div><span class="n g"><em><i>&#9733;</i><i>&#9733;</i><i>&#9733;</i><i>&#9733;</i><i>&#9733;</i></em><span id="sAvg">&ndash;</span></span><small id="sRev">Customer reviews</small></div><div><span class="n b">${live}+</span><small>Products Available</small></div><div><span class="n o">Instant</span><small>Digital delivery</small></div></div>
  </div></section>
  <section class="dv-sw">
    <div class="dv-panel">
      <div class="dv-ph2"><h2><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="10" r="3"/><path d="M6.5 18a6.5 6.5 0 0 1 11 0"/></svg>Store Products</h2><span class="dv-pill">${TILES.length} products</span></div>
      <div class="dv-gg">${draw()}</div>
      <p class="dv-all"><a href="/products?all=1">View every product and plan &rsaquo;</a></p>
    </div>
    <div class="dv-strip4">
      <div><b>${live}</b><small>Products available</small><i><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h16l-1.2 11.2a2 2 0 0 1-2 1.8H7.2a2 2 0 0 1-2-1.8z"/><path d="M8.5 8V6.5a3.5 3.5 0 0 1 7 0V8"/></svg></i></div>
      <div><b id="sTot">&ndash;</b><small>Reviews</small><i><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg></i></div>
      <div><b>Instant</b><small>Delivery</small><i><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m13 2-9 12h7l-1 8 9-12h-7z"/></svg></i></div>
      <a href="${CONFIG.discord}" target="_blank" rel="noopener"><b>Strive</b><small>Our community</small><i><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M20.3 4.4A19.6 19.6 0 0 0 15.4 3l-.6 1.3a18 18 0 0 0-5.6 0L8.6 3a19.6 19.6 0 0 0-4.9 1.5C.6 9.1-.3 13.6.1 18a19.8 19.8 0 0 0 6 3l1.3-2a12.7 12.7 0 0 1-2-1l.5-.4a14 14 0 0 0 12.2 0l.5.4-2 1 1.3 2a19.7 19.7 0 0 0 6-3c.5-5.1-.8-9.6-3.6-13.6ZM8 15.3c-1.2 0-2.2-1.1-2.2-2.4S6.8 10.5 8 10.5s2.2 1.1 2.2 2.4-1 2.4-2.2 2.4Zm8 0c-1.2 0-2.2-1.1-2.2-2.4s1-2.4 2.2-2.4 2.2 1.1 2.2 2.4-1 2.4-2.2 2.4Z"/></svg></i></a>
    </div>
    <div class="dv-panel dv-comm" id="stComm" hidden><h3>Community</h3><div id="stChips"></div></div>
  </section>`;
  main.prepend(sec);

  document.getElementById("stFind").addEventListener("submit", e => {
    e.preventDefault(); const q = e.target.querySelector("input").value.trim().toLowerCase();
    const m = q ? CONFIG.products.filter(p => (p.name + " " + p.game + " " + (p.type || "")).toLowerCase().includes(q)) : [];
    location.href = m.length ? "/" + m[0].slug : "/products?all=1";
  });

  Api.get("/api/vouches").then(d => {
    if (!d || !d.total) return;
    document.getElementById("sAvg").textContent = d.average.toFixed(1) + "/5";
    document.getElementById("sRev").textContent = d.total + " Discord reviews";
    document.getElementById("sTot").textContent = d.total;
    const seen = new Set(), people = d.reviews.filter(r => { const k = r.username; if (!k || seen.has(k)) return false; seen.add(k); return true; }).slice(0, 14);
    const chip = r => `<span class="dv-chip">${r.avatar ? `<img src="${esc(r.avatar)}" alt="" loading="lazy">` : ""}${esc(r.username)}</span>`;
    const h = people.map(chip).join("");
    document.getElementById("stChips").innerHTML = `<div class="dv-row"><div class="dv-track chips">${h}${h}${h}</div></div><div class="dv-row rev"><div class="dv-track chips">${h}${h}${h}</div></div>`;
    document.getElementById("stComm").hidden = false;
  }).catch(() => { });
})();
