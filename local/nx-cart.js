/* Cart in the Divine layout: a slide-in cart drawer (opens from the cart icon and after "Add to cart") and a re-worded
   cart page. Uses the store's own Cart (items, setQty, total) so nothing about buying changes. */
(() => {
  if (window.__nxCart || typeof Cart === "undefined") return; window.__nxCart = true;
  const seg = location.pathname.replace(/^\/|\/$|\.html$/g, "");
  const usd = n => "$" + Number(n).toFixed(2);
  let box;
  const build = () => {
    if (box) return;
    document.body.insertAdjacentHTML("beforeend", `<div class="dv-dr-ov" id="dvOv" hidden></div>
      <aside class="dv-dr" id="dvDr" aria-hidden="true" aria-label="Cart">
        <header><h2 id="dvDrT">Cart</h2><button type="button" class="x" id="dvDrX" aria-label="Close cart"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button></header>
        <div class="bd" id="dvDrB"></div>
        <footer id="dvDrF"></footer>
      </aside>`);
    box = document.getElementById("dvDr");
    document.getElementById("dvDrX").addEventListener("click", close);
    document.getElementById("dvOv").addEventListener("click", close);
    document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
    box.addEventListener("click", e => {
      const b = e.target.closest("[data-a]"); if (!b) return;
      const s = b.dataset.s, p = +b.dataset.p, any = b.dataset.any === "1";
      const it = Cart.items().find(i => i.slug === s && i.plan === p && !!i.any === any); if (!it) return;
      Cart.setQty(s, p, b.dataset.a === "inc" ? it.qty + 1 : b.dataset.a === "dec" ? it.qty - 1 : 0, any);
      render();
    });
  };
  const render = () => {
    const items = Cart.items(), n = Cart.count();
    document.getElementById("dvDrT").textContent = "Cart • " + n + " item" + (n === 1 ? "" : "s");
    document.getElementById("dvDrB").innerHTML = items.length ? items.map(i => {
      const p = productBy(i.slug), plan = p.plans[i.plan], unit = Cart.unit(i);
      const at = `data-s="${esc(i.slug)}" data-p="${i.plan}" data-any="${i.any ? 1 : 0}"`;
      return `<div class="it"><img src="${esc(p.img)}" alt=""><div class="in"><b>${esc(p.name)}</b><small>${esc(plan.n)}${i.any ? " + AnyDesk support" : ""}</small>
        <div class="qt"><button type="button" data-a="dec" ${at} aria-label="Less">&minus;</button><span>${i.qty}</span><button type="button" data-a="inc" ${at} aria-label="More">+</button></div></div>
        <div class="pr"><button type="button" class="rm" data-a="rm" ${at} aria-label="Remove"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg></button><b>${usd(unit * i.qty)}</b></div></div>`;
    }).join("") : `<div class="em"><p>Your cart is empty.</p><a class="nx-btn p" href="/products">Browse the store</a></div>`;
    document.getElementById("dvDrF").innerHTML = items.length ? `<div class="sub"><span>Subtotal</span><b>${usd(Cart.total())}</b></div><a class="nx-btn p" href="/cart">Review &amp; Checkout</a><p>Pay with Cash App or crypto (Solana). Keys arrive by email or through a Discord ticket.</p>` : "";
  };
  const open = () => { build(); render(); box.classList.add("on"); box.setAttribute("aria-hidden", "false"); const o = document.getElementById("dvOv"); o.hidden = false; requestAnimationFrame(() => o.classList.add("on")); document.body.classList.add("dv-noscroll"); };
  const close = () => { if (!box) return; box.classList.remove("on"); box.setAttribute("aria-hidden", "true"); const o = document.getElementById("dvOv"); o.classList.remove("on"); setTimeout(() => { o.hidden = true; }, 250); document.body.classList.remove("dv-noscroll"); };
  if (seg !== "cart" && seg !== "checkout") {
    document.addEventListener("click", e => { const a = e.target.closest(".nx-cart"); if (a) { e.preventDefault(); open(); } });
    // after "Add to cart" the drawer slides open, like the reference
    const add = Cart.add.bind(Cart); Cart.add = (...a) => { const r = add(...a); setTimeout(open, 60); return r; };
  }
  // cart page in the Divine layout, drawn from the store's own Cart; payment still goes through the page's own #go link
  if (seg === "cart") {
    document.body.classList.add("nx-cartpage");
    const PAY = ["Cash App", "Crypto (Solana)"];
    // plans delivered through a Discord ticket (SellApp "Static Value"); every other plan sends its key by email
    const TICKET_SLUGS = new Set(["rust-private", "rob-run", "wardogs", "apex-legends", "valorant", "chest-cheat"]);
    const TICKET_V = new Set([416469, 420433, 420436, 420437, 425025, 421204]);
    const isTicket = i => { const p = productBy(i.slug), pl = p && p.plans[i.plan]; return TICKET_SLUGS.has(i.slug) || !!(pl && TICKET_V.has(pl.v)); };
    const draw = () => {
      const wrap = document.querySelector(".wrap"), go = document.getElementById("go"); if (!wrap || !go) return;
      let cp = document.getElementById("dvCp");
      if (!cp) { wrap.insertAdjacentHTML("beforeend", `<div class="dv-cp" id="dvCp"></div>`); cp = document.getElementById("dvCp"); cp.addEventListener("click", onClick); }
      const items = Cart.items();
      if (!items.length) { cp.innerHTML = `<div class="dv-cp-h"><h1>Your Cart</h1><a href="/products">&lsaquo; Continue shopping</a></div><div class="dv-cp-em"><p>Your cart is empty.</p><a class="nx-btn p" href="/products">Browse the store</a></div>`; return; }
      const warn = document.getElementById("warn"), blocked = warn && !warn.hidden;
      cp.innerHTML = `<div class="dv-cp-h"><h1>Your Cart</h1><a href="/products">&lsaquo; Continue shopping</a></div>
        <div class="dv-cp-g"><div class="dv-cp-l">${items.map(i => {
          const p = productBy(i.slug), plan = p.plans[i.plan], at = `data-s="${esc(i.slug)}" data-p="${i.plan}" data-any="${i.any ? 1 : 0}"`;
          return `<div class="dv-ci"><img src="${esc(p.img)}" alt=""><div class="in"><b>${esc(p.name)} <span>&middot; ${esc(plan.n)}${i.any ? " + AnyDesk support" : ""}</span></b><small>${isTicket(i) ? "Key sent through a Discord ticket" : "Key sent by email after payment"}</small>
            <div class="ctl"><button type="button" data-a="dec" ${at} aria-label="Less">&minus;</button><span>${i.qty}</span><button type="button" data-a="inc" ${at} aria-label="More">+</button><button type="button" class="rm" data-a="rm" ${at}>Remove</button></div></div>
            <div class="pr">${usd(Cart.unit(i) * i.qty)} USD</div></div>`; }).join("")}</div>
          <div class="dv-cp-r"><div class="dv-box"><b>Your email. Your order.</b><p>Enter your email at checkout so we can send you the order.</p>${items.some(isTicket) ? `<p>For ticket plans, open a ticket in our <a data-discord href="#" target="_blank" rel="noopener">Discord</a> with your invoice ID to get your key.</p>` : ""}</div>
            <div class="dv-box dv-sum"><div class="row"><span>Regular price</span><b>${usd(Cart.total())} USD</b></div><div class="tot"><span>Cart total</span><b>${usd(Cart.total())} USD</b></div>
              ${blocked ? `<p class="dv-warn">${warn.innerHTML}</p>` : ""}<a class="dv-pay" id="dvGo" href="/checkout">Continue to payment</a></div>
            <p class="dv-disc">Have a discount code? Add it at checkout.</p>
            <p class="dv-terms">Taxes calculated at checkout.<br>By continuing, you agree to our <a href="/terms">Terms of service</a> and <a href="/privacy">Privacy policy</a>.</p>
            <div class="dv-secure"><small>Easy &amp; secure payment</small><div>${PAY.map(x => `<span>${x}</span>`).join("")}</div></div></div></div>`;
      cp.querySelectorAll("[data-discord]").forEach(a => { a.href = CONFIG.discord; });
    };
    const onClick = e => {
      if (e.target.closest("#dvGo")) { e.preventDefault(); document.getElementById("go").click(); return; }
      const b = e.target.closest("[data-a]"); if (!b) return;
      const s = b.dataset.s, p = +b.dataset.p, any = b.dataset.any === "1";
      const it = Cart.items().find(i => i.slug === s && i.plan === p && !!i.any === any); if (!it) return;
      // press the store's own matching button so its list, badge and totals stay in step, then redraw ours
      const own = document.querySelector(`.cart-list [data-a="${b.dataset.a}"][data-s="${CSS.escape(s)}"][data-p="${p}"][data-any="${any ? 1 : 0}"]`);
      if (own) own.click(); else Cart.setQty(s, p, b.dataset.a === "inc" ? it.qty + 1 : b.dataset.a === "dec" ? it.qty - 1 : 0, any);
      setTimeout(draw, 30);
    };
    let t; const later = () => { clearTimeout(t); t = setTimeout(draw, 60); };
    draw();
    new MutationObserver(m => { if (m.some(r => !(r.target.closest && r.target.closest("#dvCp")))) later(); }).observe(document.querySelector(".wrap") || document.body, { childList: true, subtree: true });
  }
})();
