/* Chest Cheat (Fortnite) and Rob Run (Steam). Loaded right after /assets/site.js (see nx-boot.js), before any page script
   runs, so every page (store, status, search, product pages) sees them in CONFIG.products.

   Plans: n = name, p = price, pop = "Most popular" badge, sold = sold out.
   v = SellApp variant id: NOT SET YET, so the Buy button isn't shown and the page offers "Open a ticket to buy" instead
   (ticketOnly). When the SellApp products exist, put each plan's variant id in v and remove ticketOnly: Buy Now, Add to Cart
   and the checkout then work like every other product. */
(() => {
  if (typeof CONFIG === "undefined" || !CONFIG.products) return;
  // "How it works" for ticket orders (the page's default steps describe the instant-checkout flow)
  const ticketSteps = [["Buy your key", "Pick your plan and pay with Cash App or Solana. About 30 seconds."], ["Get your key", "Once you've paid, your order page shows how to get your key and the setup guide."], ["Queue and play", "Launch the game and play like normal. Our Discord support team is there if you need a hand."]];
  const items = [
    {
      slug: "chest-cheat", name: "Chest Cheat", type: "Private", game: "Fortnite", img: "/local/cards/box-chest-cheat.webp", desc: "Chest Cheat for Fortnite. Available for a limited time.",
      features: ["Chest Cheat for Fortnite", "Limited time only", "Instant key delivery and Discord support"],
      details: "Chest Cheat for Fortnite is only available for a limited time. Keys are delivered through our Discord, and our team is there if you need a hand with setup.",
      slotNote: "Chest Cheat is only available for a limited time.",
      groups: [["Chest Cheat", ["Made for Fortnite", "Available for a limited time only", "Delivered through our Discord", "Same Discord support as every Strive product"]]],
      os: "Windows 10/11",
      plans: [{ n: "1 Day", p: 9.99, v: 426214 }, { n: "7 Days", p: 59.99, v: 426215, pop: true }, { n: "30 Days", p: 144.99, v: 426216 }]
    },
    {
      slug: "rob-run", name: "Rob Run", type: "Private", game: "Rob Run", img: "/local/cards/box-rob-run.webp", desc: "Rob Run (Steam) tool.",
      features: ["Made for Rob Run on Steam", "Day, week, month and lifetime keys", "Instant key delivery and Discord support"],
      details: "Our Rob Run tool is made for Rob Run, the multiplayer crime game on Steam. Pick a day, week, month or lifetime key. Keys are delivered through our Discord, and our team is there if you need a hand with setup.",
      groups: [["Rob Run", ["Made for Rob Run on Steam", "Day, 3 day, week, month and lifetime keys", "Delivered through our Discord", "Same Discord support as every Strive product"]]],
      os: "Windows 10/11",
      plans: [{ n: "1 Day", p: 4.99, v: 426218 }, { n: "3 Day", p: 8.99, v: 426219 }, { n: "1 Week", p: 15.99, v: 426220, pop: true }, { n: "1 Month", p: 32.99, v: 426221 }, { n: "Lifetime", p: 109.99, v: 426222 }]
    },
    {
      slug: "wardogs", name: "Wardogs", type: "External", game: "Wardogs", img: "/local/banners/strive-wardogs.jpg",desc: "Wardogs external with aimbot, ESP and radar.",
      features: ["Aimbot with smoothing, prediction and visible check", "Player ESP: boxes, skeletons, names, distance and health bars", "Radar and config import / export"],
      details: "Wardogs is a 1PC external cheat for Windows 10/11 on Intel and AMD, and it works on every supported game platform. Pick a day, week, month or lifetime key. Keys are delivered through our Discord, and our team is there if you need a hand with setup.",
      groups: [
        ["Aimbot", ["Aimbot and keybind", "Target: head, chest or pelvis", "Prediction and visible check", "Lock target", "Smoothing and deadzone", "Max distance"]],
        ["Aimbot settings", ["FOV circle", "Dynamic FOV", "Target line"]],
        ["Player", ["Show squad and faction", "Show wounded enemies and friendlies", "Names with visible / hidden colours", "Loadout cost", "Box: full or corner", "Skeleton", "Distance", "Health bar"]],
        ["Radar", ["Radar with team and wounded", "Distance visualizer and scaling", "Background alpha and player size", "Render radius and distance", "Enemy colour"]],
        ["Other", ["Max render distance", "Max squad render distance", "Max faction render distance"]],
        ["Settings", ["Accent colour", "ESP font size", "Watermark", "Show FPS"]],
        ["Configs", ["Import clipboard config", "Export clipboard config", "Exit cheat"]]
      ],
      groupSubs: { "Aimbot": "Will Help You To Aim At Your Enemies More Easily.", "Aimbot settings": "Fine-Tune How The Aimbot Looks And Behaves.", "Player": "See Every Enemy Clearly, Even Through Cover.", "Radar": "Track The Whole Lobby On A Customizable Radar.", "Other": "Control Exactly How Far Everything Renders.", "Settings": "Full Control Over How The Menu Runs.", "Configs": "Import, Export And Manage Your Setups." },
      requirements: ["Operating System: Windows 10/11", "Supported CPU: Intel + AMD", "Supported game platforms: All Platforms Supported.", "Cheat Type: 1PC External Cheat"],
      os: "Windows 10/11 (Intel + AMD, 1PC external)",
      plans: [{ n: "1 Day", p: 4.99, v: 427808 }, { n: "3 Day", p: 9.99, v: 427809 }, { n: "1 Week", p: 17.99, v: 427810 }, { n: "1 Month", p: 34.99, v: 427811, pop: true }, { n: "Lifetime", p: 149.99, v: 427812 }]
    },
    {
      slug: "apex-legends", name: "Apex Legends", type: "External", game: "Apex Legends", img: "/local/banners/strive-apex-legends.jpg",desc: "Apex Legends external with aimbot, ESP and radar.",
      gallery: ["/local/banners/strive-apex-legends.jpg", "/local/shots/apex-1.jpg", "/local/shots/apex-2.jpg", "/local/shots/apex-3.jpg"],
      features: ["Aimbot with smoothing, triggerbot and recoil control", "Player and world ESP with loot, deathboxes and filters", "Customisable radar and saved profiles"],
      details: "Apex Legends is a 1PC external cheat for Windows 10/11 on Intel and AMD, and it works on every supported game platform. Pick a 7 day or 30 day key. Keys are delivered through our Discord, and our team is there if you need a hand with setup.",
      groups: [
        ["Aimbot", ["Aim key and hold to aim", "Aim on attack", "Check visibility", "Ignore friends", "Lock target", "Aim bone: head", "Smooth aim", "Triggerbot and RCS", "Recoil control and RCS strength", "Game sensitivity adjustment"]],
        ["Visuals", ["Player ESP, teammates and downed players", "Player glow and spectator list", "Max distance and skeleton width", "Box and 3D box", "Name, health bar and armor bar", "Skeleton / spine", "Weapon and distance", "Snapline, trail and aim point", "Origin dot and sky dot", "Downed player options"]],
        ["World ESP", ["Loot ESP", "Deathboxes and containers with distance", "Text labels and item glow", "Weapon, ammo and medical filters", "Grenade, sights and attachment filters", "Armor, backpack and misc filters"]],
        ["Radar", ["Radar enabled and circle mode", "Position, size and zoom", "Opacity, appearance and outline", "Centre cross", "Show players and bots", "Fade edges and minimum alpha"]],
        ["Misc", ["Player and item text scaling", "Font size near / far", "Configurations", "Save / load profiles"]]
      ],
      groupSubs: { "Aimbot": "Will Help You To Aim At Your Enemies More Easily.", "Visuals": "Will Help You See Your Enemies More Easily, Especially Behind Walls.", "World ESP": "Comprehensive World Awareness For All Interactable Elements.", "Radar": "Customizable Radar Perfect For Legit Cheating.", "Misc": "Miscellaneous Features" },
      requirements: ["Operating System: Windows 10/11", "Supported CPU: Intel + AMD", "Supported game platforms: All Platforms Supported.", "Cheat Type: 1PC External Cheat"],
      os: "Windows 10/11 (Intel + AMD, 1PC external)",
      plans: [{ n: "7 Day", p: 20.99, v: 427815 }, { n: "30 Day", p: 49.99, v: 427816, pop: true }]
    },
    {
      slug: "valorant", name: "Valorant", type: "Private", game: "Valorant", img: "/local/cards-hq/strive-valorant.jpg",desc: "Valorant aimbot and ESP.",
      gallery: ["/local/cards-hq/strive-valorant.jpg", "/local/shots/valorant-1.jpg"],
      features: ["Aimbot with FOV circle and recoil control", "Box ESP, bones, health and range", "Radar and team check"],
      details: "Valorant private with aimbot, ESP and radar for Windows 10 or 11. Pick a day, week, month or lifetime key. Keys are delivered through our Discord, and our team is there if you need a hand with setup.",
      requirements: ["Windows 10 or 11"],
      groups: [
        ["Aimbot", ["Enable Aimbot", "Visibility check", "Draw FOV circle", "Draw target traces", "FOV radius", "Recoil control", "Aim trap", "X speed", "Y speed", "Aiming range", "Hitbox", "Aim hotkey"]],
        ["Visuals", ["Box ESP", "Showline", "Show health", "Show range", "Show head", "Show holding", "Show skill / trap", "Show teammate", "Show warning", "Radar ESP", "Show bones", "Show rank", "Visibility check", "Team check"]],
        ["Radar", ["Radar"]]
      ],
      groupSubs: { "Aimbot": "Advanced Targeting Options.", "Visuals": "Enhance Situational Awareness.", "Radar": "Additional Gameplay Enhancements." },
      os: "Windows 10 or 11",
      plans: [{ n: "1 Day", p: 7.99, v: 427822 }, { n: "1 Week", p: 29.99, v: 427824 }, { n: "1 Month", p: 49.99, v: 427825, pop: true }, { n: "Lifetime", p: 249.99, v: 427826 }]
    }
  ];
  // site.js gives every product its add-on (AnyDesk support) when it loads, before these exist: do the same here
  // the live status (set by the team's bot, per product slug) doesn't know these two yet: until it does, show them as Undetected,
  // which is also what the store page assumes for any product without a status
  if (typeof Api !== "undefined" && Api.status) {
    const orig = Api.status.bind(Api);
    Api.status = (...a) => orig(...a).then(d => { d = d || {}; items.forEach(p => { if (!d[p.slug]) d[p.slug] = { status: "undetected" }; }); return d; });
  }
  // fake vouches taken off the site, matched on their exact post time (the bot's vouch numbers can be reused).
  // The count and average shown on the pages leave them out too.
  const FAKE_VOUCHES = [1795759643364];
  if (typeof Api !== "undefined" && Api.get) {
    const get = Api.get.bind(Api);
    Api.get = (path, ...rest) => get(path, ...rest).then(d => {
      if (!String(path).startsWith("/api/vouches") || !d || !Array.isArray(d.reviews)) return d;
      const gone = d.reviews.filter(r => FAKE_VOUCHES.includes(+new Date(r.at)));
      if (!gone.length) return d;
      const reviews = d.reviews.filter(r => !gone.includes(r)), total = d.total - gone.length;
      const stars = gone.reduce((s, r) => s + r.stars, 0), average = total > 0 ? (d.reviews.length === d.total ? reviews.reduce((s, r) => s + r.stars, 0) : d.average * d.total - stars) / total : 0;
      return Object.assign({}, d, { reviews, total, average: Math.round(average * 100) / 100 });
    });
  }
  items.forEach(p => { p.steps = ticketSteps; if (!CONFIG.products.some(x => x.slug === p.slug)) { p.addon = Object.assign({ price: CONFIG.addon.price, v: CONFIG.addon.v }, p.addon); CONFIG.products.push(p); } });
  // plans with no keys left in SellApp: checkout refuses them ("maximum purchase quantity of 0"), so they show as
  // sold out. After adding keys in SellApp, take the plan off this list.
  const SOLD_OUT = { "fortnite-private": ["Day"], "r6-external": ["3 Day"], "fortnite-ai": ["3 Days"] };
  CONFIG.products.forEach(p => (p.plans || []).forEach(x => { if ((SOLD_OUT[p.slug] || []).includes(x.n)) { x.sold = true; x.stock = 0; } }));
})();
