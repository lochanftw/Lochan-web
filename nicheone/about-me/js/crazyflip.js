function crazyFlip() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let crazyItems = document.querySelectorAll(".crazy");

  crazyItems.forEach(item => {
    item.innerHTML = item.textContent
      .split("")
      .map(ch => {
        if (ch === "?") {
          return `<span class="question">${ch}</span>`;
        }
        return `<span>${ch}</span>`;
      })
      .join("");

    let spans = item.querySelectorAll("span");
    let cnt = 0;

    setInterval(() => {
      if (document.hidden) return;
      spans.forEach(span => span.classList.remove("active"));
      spans[cnt].classList.add("active");
      cnt++;
      if (cnt >= spans.length) cnt = 0;
    }, 250);
  });
}

crazyFlip();
