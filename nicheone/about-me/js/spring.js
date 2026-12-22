document.addEventListener("DOMContentLoaded", () => {
  const anchors = document.querySelectorAll(".anchor");

  anchors.forEach((anchor, index) => {
    const path = anchor.querySelector(".top");
    const textPath = anchor.querySelector("textPath");

    if (!path) {
      console.warn("No .top path found inside anchor:", anchor);
      return;
    }

    const pathId = `top-${index}`;
    path.setAttribute("id", pathId);
    if (textPath) textPath.setAttribute("href", `#${pathId}`);

    const animateTo = (d, ease, duration = 1) => {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.killTweensOf(path);
      gsap.to(path, { attr: { d }, ease, duration });
    };

    const OPEN_D = "M 10,70 Q 100,20 190,70";
    const CLOSED_D = "M 10,70 Q 100,70 190,70";

    const li = anchor.closest("li") || anchor.parentElement;
    if (!li) return;

    li.addEventListener("pointerenter", () => animateTo(OPEN_D, "elastic.out(1.4, 0.4)", 0.8));
    li.addEventListener("pointerleave", () => animateTo(CLOSED_D, "elastic.out(1.8, 0.2)", 1.5));

    li.addEventListener("focusin", () => animateTo(OPEN_D, "elastic.out(1.4, 0.4)", 0.8));
    li.addEventListener("focusout", () => animateTo(CLOSED_D, "elastic.out(1.8, 0.2)", 1.5));
  });
});
