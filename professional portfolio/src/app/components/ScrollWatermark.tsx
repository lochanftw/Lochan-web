import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

export function ScrollWatermark({
  text,
  dark = false,
  direction = "left",
}: {
  text: string;
  dark?: boolean;
  direction?: "left" | "right";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    direction === "left" ? ["6%", "-12%"] : ["-12%", "6%"]
  );

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none select-none overflow-hidden absolute inset-x-0 top-10 z-0"
    >
      <motion.div
        style={{
          x,
          fontFamily: "var(--font-display)",
          fontSize: "clamp(110px, 20vw, 260px)",
          lineHeight: 0.82,
          letterSpacing: "0.02em",
          whiteSpace: "nowrap",
          color: dark ? "rgba(255,255,255,0.032)" : "rgba(17,17,17,0.032)",
          willChange: "transform",
        }}
      >
        {text} · {text}
      </motion.div>
    </div>
  );
}

