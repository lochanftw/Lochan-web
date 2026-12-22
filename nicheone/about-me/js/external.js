// Prevent any click (including dynamically injected widgets) from navigating to external sites or apps.
document.addEventListener("click", function (e) {
  const link = e.target.closest("a[href], area[href]");
  if (!link) return;
  const raw = (link.getAttribute("href") || "").trim();
  if (!raw || raw.startsWith("#")) return;
  try {
    const url = new URL(link.href, window.location.href);
    const sameOrigin =
      (url.protocol === "http:" || url.protocol === "https:") &&
      url.hostname === window.location.hostname;
    if (!sameOrigin) {
      e.preventDefault();
      e.stopPropagation();
    }
  } catch {
    e.preventDefault();
  }
}, true);
