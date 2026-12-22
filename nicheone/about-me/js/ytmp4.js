document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll(".yt-embed").forEach(el => {
    el.addEventListener("click", () => {
      const vid = el.dataset.id;

      const isMP4 = vid.endsWith(".mp4");

      let mediaEl;

      if (isMP4) {
        mediaEl = document.createElement("video");
        mediaEl.src = vid;
        mediaEl.controls = true;
        mediaEl.autoplay = true;
      } else {
        mediaEl = document.createElement("iframe");
        mediaEl.src = `https://www.youtube.com/embed/${vid}?autoplay=1`;
        mediaEl.frameBorder = "0";
        mediaEl.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
        mediaEl.allowFullscreen = true;
      }

      mediaEl.style.width = "100%";
      mediaEl.style.height = "220px";

      const closeBtn = document.createElement("button");
      closeBtn.textContent = "Close ✖";

      const container = document.createElement("div");
      container.appendChild(mediaEl);
      container.appendChild(closeBtn);

      el.replaceWith(container);

      closeBtn.addEventListener("click", () => {
        container.replaceWith(el);
      });
    });
  });
});