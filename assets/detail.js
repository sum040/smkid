/* SMKID — detail page script: smooth scroll + reveal (same feel as home) */

let lenis = null;
if (window.Lenis) {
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
    if (lenis) lenis.scrollTo(target, { duration: 1.0 });
    else window.scrollTo({ top: target === 0 ? 0 : target.offsetTop, behavior: "smooth" });
  });
});

const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      io.unobserve(entry.target);
    }
  });
}, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });

document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

/* Fit the hero image into what is left of the first screen */
(function () {
  const frame = document.querySelector(".d-hero__frame");
  if (!frame) return;
  function fit() {
    const top = frame.getBoundingClientRect().top + window.scrollY;
    const h = Math.max(320, window.innerHeight - top - 40);
    frame.style.setProperty("--hero-h", h + "px");
    // Wider than 2.3:1 would cut the product, so narrow the frame instead,
    // snapped to whole grid columns from the left edge.
    const W = frame.parentElement.clientWidth -
      parseFloat(getComputedStyle(frame.parentElement).paddingLeft) -
      parseFloat(getComputedStyle(frame.parentElement).paddingRight);
    const g = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--gutter")) || 20;
    const col = (W - 11 * g) / 12;
    const n = Math.max(1, Math.min(12, Math.floor((h * (parseFloat(frame.dataset.ratio) || 2.3) + g) / (col + g))));
    frame.style.setProperty("--hero-w", (n * col + (n - 1) * g) + "px");
  }
  fit();
  window.addEventListener("resize", fit);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
})();

/* iPhone: if autoplay is blocked (for example Low Power Mode), start on the first touch or scroll */
document.querySelectorAll("video[autoplay]").forEach((v) => {
  v.muted = true;
  const start = () => { const p = v.play(); if (p && p.catch) p.catch(() => {}); };
  start();
  ["touchstart", "scroll", "click"].forEach((ev) =>
    window.addEventListener(ev, start, { once: true, passive: true }));
});
