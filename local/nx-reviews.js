/* Reviews page in the Divine layout: a centred "Players don't hold back." title, the rating, and every review as a card
   in a three-column grid (from the Discord /vouch command), with a note on how to add one. */
(() => {
  const main = document.querySelector("main"); if (!main || document.querySelector(".dv-rv")) return;
  document.body.classList.add("nx-rv-new");
  const sec = document.createElement("div"); sec.className = "dv-rv";
  sec.innerHTML = `<h1>Players don't <span>hold back.</span></h1>
    <p class="dv-sub">Customer experiences with Strive.</p>
    <div class="dv-rsum" id="rvSum" hidden><b id="rvAvg2"></b><span class="stars" id="rvStars"></span><small id="rvCnt"></small></div>
    <div class="dv-rgrid" id="rvGrid"></div>
    <button type="button" class="nx-btn g dv-more" id="rvMore" hidden>Show more reviews</button>
    <div class="dv-howto"><b>Bought a product?</b><p>Claim the Customer role in our Discord, then run <code>/vouch</code> to add your review.</p><a class="nx-btn p" data-discord href="#" target="_blank" rel="noopener">Join our Discord</a></div>`;
  const foot = document.querySelector(".nx-foot"); if (foot) foot.before(sec); else main.prepend(sec);
  sec.querySelectorAll("[data-discord]").forEach(a => { a.href = CONFIG.discord; });
  let all = [], shown = 0; const STEP = 24;
  const card = r => `<article class="nx-rev"><div class="st">${"★".repeat(r.stars)}<span>${"★".repeat(5 - r.stars)}</span></div><p>${esc(cleanMsg(r.message))}</p><footer>${r.avatar ? `<img src="${esc(r.avatar)}" alt="" loading="lazy">` : ""}<b>${esc(r.username || "Customer")}</b></footer></article>`;
  const more = () => { const n = all.slice(shown, shown + STEP); shown += n.length; document.getElementById("rvGrid").insertAdjacentHTML("beforeend", n.map(card).join("")); document.getElementById("rvMore").hidden = shown >= all.length; };
  Api.get("/api/vouches").then(d => {
    if (!d || !d.reviews) return;
    all = d.reviews.filter(r => (r.message || "").trim());
    document.getElementById("rvAvg2").textContent = d.average.toFixed(1) + "/5";
    document.getElementById("rvStars").textContent = "★★★★★";
    document.getElementById("rvCnt").textContent = "Based on " + d.total + " Discord review" + (d.total === 1 ? "" : "s");
    document.getElementById("rvSum").hidden = false;
    more();
  }).catch(() => { });
  document.getElementById("rvMore").addEventListener("click", more);
})();
