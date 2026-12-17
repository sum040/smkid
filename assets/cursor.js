/* Point-color dot that follows the mouse (owner request, 2026-12-17).
   Mouse only: skipped on touch screens. Grows only over clickable things (links, buttons). */
(() => {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  const dot = document.createElement("div");
  dot.className = "cursor-dot";
  dot.setAttribute("aria-hidden", "true");
  document.body.appendChild(dot);

  let x = -100, y = -100, cx = x, cy = y, shown = false;

  window.addEventListener("mousemove", (e) => {
    x = e.clientX; y = e.clientY;
    if (!shown) { cx = x; cy = y; shown = true; dot.classList.add("is-visible"); }
    const hot = e.target.closest("a[href], button:not([disabled])");
    dot.classList.toggle("is-hot", !!hot);
  }, { passive: true });

  document.addEventListener("mouseleave", () => { shown = false; dot.classList.remove("is-visible"); });

  const tick = () => {
    cx += (x - cx) * 0.08;
    cy += (y - cy) * 0.08;
    dot.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`;
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
})();
