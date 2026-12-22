window.inverted = false;

let inter = null;
const heartBtn = document.querySelector(".three");

new Image().src = "/Lochan-web/nicheone/about-me/img/rain.png";

function createHeart() {
  if (document.hidden) return;
  const h = document.createElement("img");
  h.src = "/Lochan-web/nicheone/about-me/img/rain.png";
  Object.assign(h.style, {
    left: Math.random() * 100 + "vw",
    zIndex: 1e6,
    position: "fixed",
    animationDuration: Math.random() * 5 + 3 + "s",
    filter: `brightness(${100 + Math.random() * -20}%) hue-rotate(-30deg)`,
  });
  h.classList.add("heart");
  h.alt = "";
  document.body.appendChild(h);
  setTimeout(() => h.remove(), 7000);
}

heartBtn?.addEventListener("click", () => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (inter) { clearInterval(inter); inter = null; }
  else inter = setInterval(createHeart, 100);
});

document.addEventListener("DOMContentLoaded", () => {
  const btn = document.querySelector(".six");
  btn?.addEventListener("click", () => {
    window.inverted = !window.inverted;
    // Toggle a true moonlit night theme class instead of inverting artwork colors.
    document.documentElement.style.filter = "";
    document.body.classList.toggle("goodnite-mode", window.inverted);
  });
});
