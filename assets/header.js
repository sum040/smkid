/* Header: hide while scrolling down, show again when scrolling up. */
(function () {
  const header = document.querySelector(".header");
  if (!header) return;
  let lastY = window.scrollY;
  let ticking = false;

  function update() {
    const y = window.scrollY;
    const diff = y - lastY;
    if (y < 80) header.classList.remove("is-hidden");
    else if (diff > 4) header.classList.add("is-hidden");
    else if (diff < -4) header.classList.remove("is-hidden");
    if (Math.abs(diff) > 4 || y < 80) lastY = y;
    ticking = false;
  }

  window.addEventListener("scroll", () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });

  // Keyboard focus inside the header always brings it back.
  header.addEventListener("focusin", () => header.classList.remove("is-hidden"));
})();
