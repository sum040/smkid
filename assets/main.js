/* SMKID — main script
   Content lives in the two arrays below. Replace the placeholder
   text (and later, add image paths) without touching the layout. */

const PRODUCTS = [
  {
    name: "Lift-to-Start Brushing Timer",
    desc: "Lifting the toothbrush is the start button of a three-minute timer.",
    year: "2026", category: "Bath", material: "ABS, Silicone",
    link: "works/brushing-timer.html",
    image: "assets/img/product-01.jpg?v=3",
    image2: "assets/img/product-01-hero.jpg?v=2",
    alt: "Close-up of the brushing timer holder: a soft mint body with a dark screen and a small light bar below it.",
    // Kept for a future detail page (not shown yet)
    problem: "There is no easy way to know how long you have brushed, so most people stop before the recommended two to three minutes. Turning on a timer with wet hands is a hassle too.",
    solution: [
      "A small toothbrush holder with a number display. A push switch sits at the bottom of the brush slot.",
      "While the toothbrush rests in the slot, its weight presses the switch and the display stays off.",
      "Lift the toothbrush and the switch pops up: the display lights up at 3:00 and starts counting down.",
      "At 0:00 a short sound and light signal the end of brushing. Put the brush back and it resets to 3:00.",
      "After 180 uses (about three months) a replace-brush icon appears. Reset with the button on the back."
    ]
  },
  {
    name: "Name Tag Power Strip",
    link: "works/name-tag-power-strip.html",
    desc: "See at a glance which switch powers which device.",
    year: "2026", category: "Living", material: "PC, ABS",
    image: "assets/img/product-02.jpg?v=3",
    image2: "assets/img/product-02-b.jpg?v=4",
    credit: "Rendered by Gemini, ChatGPT",
    alt: "Close-up of a cream and blue power strip: a black panel shows a name and watt use for each outlet, with a glowing power button.",
    // Kept for a future detail page (not shown yet)
    forWhom: "Anyone who uses a power strip, in a studio flat, an office or anywhere else.",
    problem: [
      "When turning a switch off, you cannot tell which switch belongs to which device, so you end up flipping them one by one.",
      "Switching off the wrong one can cut the Wi-Fi router by mistake."
    ],
    solution: [
      "A power strip with four or more outlets, each with its own switch.",
      "Next to every switch sits an icon roulette (TV, router, charger and more) that you turn sideways to match the plugged-in device.",
      "The roulette is built in, so it never gets lost.",
      "One look at the icons tells you exactly which switch to turn off."
    ]
  },
  {
    name: "Flat-Side Toothpaste Cap",
    link: "works/flat-side-toothpaste-cap.html",
    desc: "One flat side keeps it from rolling and squeezes out the last of the toothpaste.",
    year: "2026", category: "Bath", material: "PP",
    image: "assets/img/product-03.jpg?v=4", pos: "50% 15%",
    image2: "assets/img/product-03-b.jpg?v=3",
    credit: "Rendered by Gemini, ChatGPT",
    alt: "Close-up of a toothpaste tube with a blue cap that has one flat side.",
    // Kept for a future detail page (not shown yet)
    problem: [
      "A toothpaste cap set down while brushing rolls across the sink and falls into the drain or onto the floor.",
      "The end of the tube is hard to squeeze by hand, so a fair amount of toothpaste gets thrown away."
    ],
    solution: [
      "A round cap with one side cut flat, giving it a D-shaped cross section.",
      "Set it down and the flat side rests on the counter, so it does not roll.",
      "When little toothpaste is left, press the edge of the flat side against the end of the tube and push toward the opening.",
      "The flat side presses evenly across the full width of the tube and gathers the rest of the toothpaste at the front."
    ]
  },
  {
    name: "Magnetic Switch Board",
    link: "works/magnetic-switch-board.html",
    desc: "A magnetic board that fits over your light switch.",
    year: "2026", category: "Living", material: "ABS, Steel plate",
    image: "assets/img/product-06.jpg?v=2", pos: "88% 50%",
    image2: "assets/img/product-06-b.jpg?v=3",
    credit: "Rendered by Gemini, ChatGPT",
    alt: "Close-up of a pale gray-green board mounted over two white light switches, with a round and a square metal magnet on it."
  },
  {
    name: "Centrifugal Spin Cap",
    link: "works/centrifugal-spin-cap.html",
    desc: "Spin it by the ring and the last of the sauce gathers at the cap.",
    year: "2026", category: "Kitchen", material: "ABS, Silicone, Steel bearing",
    image: "assets/img/product-05.jpg", pos: "50% 30%",
    image2: "assets/img/product-05-b.jpg",
    credit: "Rendered by Gemini, ChatGPT",
    alt: "A gray clamp with a steel bearing and a finger ring, fitted to the bottom of a sauce bottle."
  },
  {
    name: "Life-Size Frame (XYZ Tape)",
    link: "works/life-size-frame.html",
    desc: "Pull three tapes from one corner to build a life-size frame of your furniture before you buy.",
    year: "2026", category: "Tool", material: "ABS, Steel tape",
    image: "assets/img/product-04.jpg?v=2",
    image2: "assets/img/product-04-b.jpg",
    credit: "Rendered by Gemini, ChatGPT",
    alt: "Close-up of a white measuring device with a display, a tape pulled out of a metal slot and a braided strap.",
    // Kept for a future detail page (not shown yet)
    forWhom: [
      "People buying large furniture online, such as sofas, beds and wardrobes.",
      "Early adopters who change furniture often, and people who move a lot."
    ],
    features: [
      "Three tapes extend at right angles from three faces of a small cube body.",
      "Each tape has its own color: x red, y green, z blue.",
      "A button locks each tape at the length you want, and another rewinds all at once.",
      "How the remaining edges connect, the maximum length and the weight are still being decided."
    ],
    problem: [
      "Before buying, it is hard to know whether a large piece of furniture will fit through the front door, the elevator or a bent hallway.",
      "Measuring one direction at a time leaves only numbers; it does not show whether the piece will catch when all three directions move together."
    ],
    solution: [
      "Extend three tapes at once for the width (x), depth (y) and height (z) of the furniture.",
      "The tapes become three edges of a box, so you can carry a life-size frame through the passage.",
      "If it catches, you can see right away which direction, x, y or z, is the problem."
    ]
  }
];

/* Sketches: add `image` (and `alt`) to replace a gray frame */
const SKETCHES = [
  { title: "Brushing Timer", image: "assets/img/sketch-01.jpg", alt: "Pencil sketches of the toothbrush timer holder: brush in, brush lifted, and a two-slot version showing 2:59." },
  { title: "Name Tag Power Strip", image: "assets/img/sketch-02.jpg?v=2", alt: "Line sketch of a four-outlet power strip with a long slot along its front, and a strip below showing 25W/h, 10W/h, 0W/h and 5W/h." },
  { title: "Flat-Side Toothpaste Cap", image: "assets/img/sketch-03.jpg", alt: "Line sketch of a toothpaste tube with a D-shaped cap, and top views of the cap shape." },
  { title: "Magnetic Board", image: "assets/img/sketch-10.jpg", alt: "Line sketch of a wall board with magnetic pieces and frames, and a side view of a frame on the board." },
  { title: "Bottle Ring", image: "assets/img/sketch-05.jpg", alt: "Line sketches of a ring-shaped tool with a split collar, and a hand turning it on a bottle neck." },
  { title: "Life-Size Frame", image: "assets/img/sketch-04.jpg", alt: "Line sketch of a box-shaped device with three tapes extending in x, y and z, a strap, and a display showing X, Y, Z in mm with a reset button." },
  { title: "Divided Box", image: "assets/img/sketch-07.jpg", alt: "Line sketch of two storage boxes with three inner compartments, one square-cornered and one rounded." },
  { title: "Slide Holder", image: "assets/img/sketch-08.jpg", alt: "Line sketch of a two-part holder that slides apart, with a dotted sponge end and a knob on top." },
  { title: "Ice Tray Pop", image: "assets/img/sketch-09.jpg", alt: "Line sketch of a long tray with a small square pressed out of its top, and a cube falling out." },
  { title: "Two-Tier Stand", image: "assets/img/sketch-06.jpg", alt: "Line sketch of a two-level stand with a round hole and a side notch on top, holding a brush." },
  { title: "Edge Strip", image: "assets/img/sketch-11.jpg", alt: "Line sketch of a long wedge-shaped strip with a cord at one end, a pencil and a small cloud shape." },
  { title: "Soap Rest", image: "assets/img/sketch-12.jpg", alt: "Line sketch of an oval soap dish with a ridged lid resting open behind a bar of soap." },
  { title: "Sock Hanger", image: "assets/img/sketch-13.jpg", alt: "Line sketch of a hanger with a hook and two clips, each holding a sock." },
  { title: "Under-Desk Hook", image: "assets/img/sketch-14.jpg", alt: "Line sketch of a desk with a rail under the top and hooks holding a bag and a mouse." },
  { title: "Towel Bar", image: "assets/img/sketch-15.jpg", alt: "Line sketches of a wall-mounted bar, a single long bar, and a towel hung over a bar." },
  { title: "Slot Box", image: "assets/img/sketch-16.jpg?v=2", alt: "Pencil sketch of a long box with five square slots, two of them shaded, and a turning arrow above." },
  { title: "Clip Rail", image: "assets/img/sketch-17.jpg", alt: "Pencil sketch of a small clip, a long rail with a slot, and a sheet of paper hung from the rail by a clip." },
  { title: "Straw Handle", image: "assets/img/sketch-18.jpg", alt: "Pencil sketch of a square cup with a C-shaped handle and a straw clip, and the handle piece on its own." },
  { title: "Charging Strip", image: "assets/img/sketch-19.jpg", alt: "Pencil sketches of a slim power strip, and strips with a round wireless charging pad." },
  { title: "Three-Minute Box", image: "assets/img/sketch-20.jpg", alt: "Sketches of a wall unit, a soft square box, and a container whose top tips over after 3 minutes." },
  { title: "Phone Lamp", image: "assets/img/sketch-21.jpg", alt: "Pencil sketch of a desk lamp with a phone stand in its base over an open book, and a folded side view." },
  { title: "Cup Sleeve Face", image: "assets/img/sketch-22.jpg", alt: "Pencil sketch of a cup sleeve with a face that looks worried when hot and smiles when the drink is ready." },
  { title: "Pill Check Bowl", image: "assets/img/sketch-23.jpg", alt: "Pencil sketch of a half-round container with a lid window and a tilted side view, for checking what was taken." },
  { title: "Bar Grip", image: "assets/img/sketch-24.jpg", alt: "Pencil sketch of a curved grip with a hole that slides onto a bar, shown from two angles." },
  { title: "Petal Bowl", image: "assets/img/sketch-25.jpg", alt: "Line sketch of a bowl with petal-shaped flaps that fold closed into a round lid." },
  { title: "Slot Hanger", image: "assets/img/sketch-26.jpg", alt: "Line sketch of a hanger with three small slots on the hook base." },
  { title: "Speaker Dome", image: "assets/img/sketch-27.jpg", alt: "Line sketch of a small dome speaker hung over one person so another nearby is not disturbed." },
  { title: "Monitor Clip", image: "assets/img/sketch-28.jpg", alt: "Line sketch of a clip on top of a monitor with a small item hanging from a string behind it." },
  { title: "Strap Pot", image: "assets/img/sketch-29.jpg", alt: "Line sketch of a round pot with a slotted lid and a loop strap attached at the side." },
  { title: "Rail Board", image: "assets/img/sketch-30.jpg", alt: "Line sketches of a board with vertical rails, before and after tools and notes are arranged." }
];

const pad = (n) => String(n).padStart(2, "0");

/* ---------- Render products ---------- */
const workGrid = document.getElementById("work-grid");
workGrid.innerHTML = PRODUCTS.map((p, i) => `
  <${p.link ? `a href="${p.link}"` : `article tabindex="0"`} class="product reveal${p.link ? " product--link" : ""}${p.image2 ? " has-second" : ""}" aria-label="${p.name}">
    <p class="product__caption">
      <span>${pad(i + 1)}</span>
      <span>${p.name}</span>
      <span>${p.category}</span>
    </p>
    <div class="product__frame placeholder${p.image ? " has-image" : ""}">
      <div class="product__img${p.image ? "" : " placeholder"}">${p.image
        ? `<img src="${p.image}"${p.pos ? ` style="object-position:${p.pos}"` : ""} alt="${p.alt || p.name}${p.credit ? ` (${p.credit})` : ""}" loading="lazy" decoding="async">`
        : `Product ${pad(i + 1)} — Render`}</div>
      ${p.image2 ? `<div class="product__img2"${p.bg2 ? ` style="background:${p.bg2}"` : ""}><img src="${p.image2}"${p.fit2 ? ` style="object-fit:${p.fit2}"` : ""} alt="" loading="lazy" decoding="async"></div>` : ""}
      <div class="product__info" aria-hidden="true">
        <div class="product__info-inner">
          <p class="product__info-desc">${p.desc}</p>
          <dl class="product__info-specs">
            <div><dt>Year</dt><dd>${p.year}</dd></div>
            <div><dt>Category</dt><dd>${p.category}</dd></div>
            <div><dt>Material</dt><dd>${p.material}</dd></div>
          </dl>
          ${p.credit ? `<p class="product__info-credit">${p.credit}</p>` : ""}
        </div>
      </div>
    </div>
  </${p.link ? "a" : "article"}>
`).join("");

/* ---------- Render sketches ---------- */
const sketchGrid = document.getElementById("sketch-grid");
sketchGrid.innerHTML = SKETCHES.map((sk, i) => `
  <div class="sketch reveal">
    <div class="sketch__frame placeholder${sk.image ? " has-image" : ""}">${sk.image
      ? `<img src="${sk.image}" alt="${sk.alt || sk.title}" loading="lazy" decoding="async">`
      : `S—${pad(i + 1)}`}</div>
  </div>
`).join("");

/* ---------- Smooth scroll (Lenis) ---------- */
// Motion is always on, even when the OS "reduce motion" setting is enabled (owner request).
const reduceMotion = false;
let lenis = null;

if (window.Lenis && !reduceMotion) {
  lenis = new Lenis({ lerp: 0.18, smoothWheel: true });
  const raf = (time) => { lenis.raf(time); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
}

document.querySelectorAll("[data-scroll]").forEach((link) => {
  link.addEventListener("click", (e) => {
    const id = link.getAttribute("href");
    const target = id === "#top" ? 0 : document.querySelector(id);
    if (target === null) return;
    e.preventDefault();
    if (lenis) {
      lenis.scrollTo(target, { offset: 0, duration: 1.0 });
    } else {
      const y = target === 0 ? 0 : target.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: y, behavior: reduceMotion ? "auto" : "smooth" });
    }
    history.replaceState(null, "", id === "#top" ? location.pathname : id);
  });
});

/* ---------- Active nav item ---------- */
const navLinks = [...document.querySelectorAll(".header__nav a")];
const sections = navLinks.map((a) => document.querySelector(a.getAttribute("href")));

const updateActive = () => {
  const mid = window.innerHeight * 0.4;
  let current = -1;
  sections.forEach((s, i) => { if (s.getBoundingClientRect().top <= mid) current = i; });
  navLinks.forEach((a, i) => a.classList.toggle("is-active", i === current));
};
window.addEventListener("scroll", updateActive, { passive: true });
updateActive();

/* ---------- Reveal on scroll ---------- */
const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      io.unobserve(entry.target);
    }
  });
}, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });

document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

/* ---------- Works tabs (Products / Sketches) ---------- */
const tabs = [...document.querySelectorAll(".tabs__btn")];
const worksSection = document.getElementById("works");

const selectTab = (btn) => {
  if (btn.classList.contains("is-active")) return;
  const nextPanel = document.getElementById(btn.getAttribute("aria-controls"));
  const currentBtn = tabs.find((t) => t.classList.contains("is-active"));
  const currentPanel = document.getElementById(currentBtn.getAttribute("aria-controls"));

  tabs.forEach((t) => {
    const on = t === btn;
    t.classList.toggle("is-active", on);
    t.setAttribute("aria-selected", on);
    t.tabIndex = on ? 0 : -1;
  });

  // fade out current, then fade in next
  currentPanel.classList.remove("is-active");
  setTimeout(() => {
    currentPanel.hidden = true;
    nextPanel.hidden = false;
    nextPanel.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));

    // keep the tabs in view if the user had scrolled past them
    if (worksSection.getBoundingClientRect().top < 0) {
      if (lenis) lenis.scrollTo(worksSection, { immediate: true });
      else window.scrollTo(0, worksSection.offsetTop);
    }
    if (lenis) lenis.resize();

    requestAnimationFrame(() => requestAnimationFrame(() => nextPanel.classList.add("is-active")));
  }, 350);
};

tabs.forEach((btn) => btn.addEventListener("click", () => selectTab(btn)));

document.querySelector(".tabs").addEventListener("keydown", (e) => {
  if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
  const i = tabs.findIndex((t) => t.classList.contains("is-active"));
  const next = tabs[(i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length];
  next.focus();
  selectTab(next);
});

/* ---------- Hero video ----------
   The hero switches to light text only when assets/video/hero.mp4 actually loads,
   so the page still looks right before a video is added. */
const heroVideo = document.querySelector(".intro__video");
if (heroVideo) {
  const intro = document.querySelector(".intro");
  const on = () => intro.classList.add("has-video");
  if (heroVideo.readyState >= 2) on();
  else heroVideo.addEventListener("loadeddata", on, { once: true });
}

/* iPhone: if autoplay is blocked (for example Low Power Mode), start on the first touch or scroll */
document.querySelectorAll("video[autoplay]").forEach((v) => {
  v.muted = true;
  const start = () => { const p = v.play(); if (p && p.catch) p.catch(() => {}); };
  start();
  ["touchstart", "scroll", "click"].forEach((ev) =>
    window.addEventListener(ev, start, { once: true, passive: true }));
});
