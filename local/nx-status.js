/* Status page in the Divine layout: a centred "PRODUCT STATUS" title, a colour legend and a two-column list of every product
   with its current status on the right. Reads the same live status as before (Api.status) and refreshes every minute. */
(() => {
  const main = document.querySelector("main"); if (!main || document.querySelector(".dv-status")) return;
  document.body.classList.add("nx-status-new");
  const KIND = { undetected: ["ok", "Operational & Undetected"], updating: ["up", "Updating"], maintenance: ["up", "Maintenance"], development: ["up", "In Development"], detected: ["bad", "Down"], down: ["bad", "Down"] };
  const sec = document.createElement("div"); sec.className = "dv-status";
  sec.innerHTML = `<h1>Product <span>Status</span></h1>
    <div class="dv-legend"><span class="ok"><i></i>Operational &amp; Undetected</span><span class="risk"><i></i>Use At Own Risk</span><span class="up"><i></i>Updating</span><span class="bad"><i></i>Down</span></div>
    <div class="dv-sgrid" id="dvSgrid"></div>
    <p class="dv-snote">Statuses are set by our team as game patches land. Something look wrong? Open a ticket in our <a data-discord href="#" target="_blank" rel="noopener">Discord</a> and we will check it right away.</p>`;
  main.prepend(sec);
  sec.querySelectorAll("[data-discord]").forEach(a => { a.href = CONFIG.discord; });
  const draw = live => {
    const items = CONFIG.products.filter(p => !(p.soon && !p.plans));
    document.getElementById("dvSgrid").innerHTML = items.map(p => {
      const key = (typeof statusOf === "function" ? statusOf(p, live) : "undetected") || "undetected";
      const unreleased = p.dev && p.plans && p.plans.every(x => !x.p);
      const [cls, label] = unreleased ? ["up", "In Development"] : (KIND[key] || ["ok", "Operational & Undetected"]);
      return `<a class="dv-sc" href="/${p.slug}"><b>${esc(p.name)}</b><span class="${cls}"><i></i>${label}</span></a>`;
    }).join("");
  };
  draw({});
  const load = () => Api.status().then(draw).catch(() => { });
  load(); setInterval(load, 60000);
})();
