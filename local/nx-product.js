/* Product page header in the Divine layout: breadcrumb, centred title with the last word in the accent colour,
   a subtitle and two small chips. Waits for the page's own markup (.lp) and adds the header once. */
(() => {
  const seg = location.pathname.replace(/^\/|\/$|\.html$/g, "");
  const p = (typeof CONFIG !== "undefined" && CONFIG.products || []).find(x => x.slug === seg);
  if (!p) return;
  const gameOf = x => x.account ? "Fortnite Accounts" : x.game === "Spoofer" ? "HWID Spoofer" : x.game;
  const build = lp => {
    if (document.querySelector(".dv-pheader")) return;
    const words = p.name.trim().split(/\s+/), last = words.pop(), title = (words.length ? esc(words.join(" ")) + " " : "") + `<span>${esc(last)}</span>`;
    const cat = gameOf(p), slug = cat.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const h = document.createElement("div"); h.className = "dv-pheader";
    h.innerHTML = `<nav class="dv-crumb" aria-label="Breadcrumb"><a href="/">Home</a><span>&rsaquo;</span><a href="/products">Store</a><span>&rsaquo;</span><a href="/products?category=${slug}">${esc(cat)}</a><span>&rsaquo;</span><b>${esc(p.name)}</b></nav>
      <h1>${title}</h1><p>Choose your license. <a href="#" data-buy>Start playing.</a></p>
      <div class="dv-pchips"><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m13 2-9 12h7l-1 8 9-12h-7z"/></svg>Instant delivery</span><a href="/status"><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 4 6v6c0 5 3.4 8 8 9 4.6-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/></svg>Check product status</span></a></div>`;
    lp.parentNode.insertBefore(h, lp);
    // the old "Back to products" link and the page's own big title would repeat it
    const back = document.querySelector("main a.back"); if (back) back.style.display = "none";
    h.querySelector("[data-buy]").addEventListener("click", e => { e.preventDefault(); const v = document.querySelector(".lp-vars"); if (v) v.scrollIntoView({ behavior: "smooth", block: "center" }); });
  };
  const find = () => document.querySelector(".lp");

  // under the buy buttons: feature chips, a short assurance note and a button down to the details
  const extras = () => {
    const fine = document.querySelector(".lp-fine"); if (!fine || document.querySelector(".dv-pchips2")) return;
    const ic = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
    fine.insertAdjacentHTML("afterend", `<div class="dv-pchips2"><span>${ic('<path d="m13 2-9 12h7l-1 8 9-12h-7z"/>')}Instant Delivery</span><span>${ic('<path d="M12 3 4 6v6c0 5 3.4 8 8 9 4.6-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>')}Live Status</span><span>${ic('<path d="M21 12a9 9 0 1 1-3-6.7M21 4v5h-5"/>')}Free Updates</span><span>${ic('<path d="M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v5H5a1 1 0 0 1-1-1zM20 14h-3v5h2a1 1 0 0 0 1-1z"/>')}24/7 Support</span></div>
      <div class="dv-pnote">${ic('<circle cx="12" cy="12" r="9"/><path d="m8.5 12 2.5 2.5 4.5-5"/>')}<span>Your key and setup guide arrive by email right after payment, and the Strive team is on Discord if you need help.</span></div>
      <button type="button" class="dv-pfeat">View product features &darr;</button>`);
    document.querySelector(".dv-pfeat").addEventListener("click", () => { const d = document.querySelector(".lp-desc, .lp-tabs"); if (d) d.scrollIntoView({ behavior: "smooth", block: "start" }); });
  };

  // requirements box and one card per feature group, below the two main cards (replaces the old description blocks)
  const features = () => {
    const lp = find(); if (!lp || document.querySelector(".dv-feat2")) return;
    const groups = (p.groups && p.groups.length) ? p.groups : (p.features && p.features.length ? [["Features", p.features]] : []);
    let reqs = p.requirements || (p.os ? ["Operating System: " + p.os] : []);
    if (!reqs.length) {   // the page's own "System Information" box, if it has one
      const box = document.querySelector(".nx-ab-grid .nx-box ul");
      if (box) reqs = [...box.querySelectorAll("li")].map(l => l.textContent.trim()).filter(Boolean);
      else if (!window.__reqWait) { window.__reqWait = setTimeout(features, 1200); return; }
    }
    if (!groups.length && !reqs.length) return;
    const li = a => a.map(x => `<li>${esc(x)}</li>`).join("");
    const gear = '<svg class="wm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="3.2"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/></svg>';
    const sec = document.createElement("section"); sec.className = "dv-feat2";
    sec.innerHTML = (reqs.length ? `<h3 class="dv-fh">Requirements</h3><div class="dv-req"><ul>${li(reqs)}</ul></div>` : "")
      + (groups.length ? `<div class="dv-fgrid">${groups.map(g => `<div class="dv-fc"><div class="hd">${gear}<b>${esc(g[0])}</b>${(p.groupSubs && p.groupSubs[g[0]]) ? `<small>${esc(p.groupSubs[g[0]])}</small>` : ""}</div><ul>${li(g[1])}</ul></div>`).join("")}</div>` : "");
    lp.parentNode.insertBefore(sec, lp.nextSibling);
    document.body.classList.add("nx-pnew");
  };
  // the page redraws its own markup after loading, so keep the header in place for as long as the page is open
  const ensure = () => { const lp = find(); if (lp && !document.querySelector(".dv-pheader")) build(lp); extras(); features(); };
  ensure();
  new MutationObserver(ensure).observe(document.body, { childList: true, subtree: true });
})();
