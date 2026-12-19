import { useRef } from "react";
import { motion, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { Magnetic } from "./Magnetic";
import { SignalGraphic } from "./SignalGraphic";

const tickerItems = [
  "KINEX",
  "BLUEGROUND",
  "AQUADOT",
  "ANVESHAN 2026",
  "CVRDE AVADI",
  "TMS320F28379D DSP",
  "EDGE AI & MEDIAPIPE",
  "IOT SYSTEMS",
  "DATATHON 2026",
  "SA ENGINEERING HACKATHON 2026",
];

const heroLines = ["HEY,", "I'M", "LOCHAN."];

function scrollTo(id: string) {
  document.querySelector(id)?.scrollIntoView({ behavior: "auto" });
}

export function Hero({ ready }: { ready: boolean }) {
  const reduced = useReducedMotion() === true;
  const containerRef = useRef<HTMLElement>(null);
  const onScreen = useInView(containerRef);
  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const smoothMouseX = useSpring(rawMouseX, { stiffness: 70, damping: 20 });
  const smoothMouseY = useSpring(rawMouseY, { stiffness: 70, damping: 20 });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  const textParallaxY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const textFade = useTransform(scrollYProgress, [0, 0.75], [1, 0.25]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reduced || !window.matchMedia("(pointer: fine)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    rawMouseX.set(nx);
    rawMouseY.set(ny);
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        rawMouseX.set(0);
        rawMouseY.set(0);
      }}
      className="relative min-h-[100dvh] flex flex-col justify-center overflow-hidden"
      style={{ backgroundColor: "#FAFAF7", paddingTop: "92px" }}
    >
      {/* Background grid dots */}
      <div
        className="absolute inset-0 opacity-[0.038]"
        style={{
          backgroundImage: "radial-gradient(#111 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
      {/* Left: Text Content */}
      <motion.div
        className="relative z-10 px-6 md:px-16 lg:px-24 w-full flex-1 flex flex-col justify-center py-10 lg:w-[58%] lg:py-12"
        style={reduced ? undefined : { y: textParallaxY, opacity: textFade }}
      >
        {/* Pre-title */}
        <motion.div
          className="flex items-center gap-4 mb-8"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.15, duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
        >
          <div className="w-8 h-[2px]" style={{ backgroundColor: "#D42B2B" }} />
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "12px",
              letterSpacing: "0.24em",
              color: "#555555",
              textTransform: "uppercase",
            }}
          >
            ECE Engineer · IoT Developer · Edge AI Builder
          </span>
        </motion.div>

        {/* Big Name */}
        <h1 className="mb-6" aria-label="Hey, I’m Lochan.">
          {heroLines.map((line, i) => (
            <span key={line} className="block overflow-hidden" aria-hidden="true">
              <motion.span
                className="block"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(62px, 12vw, 164px)",
                  lineHeight: 0.88,
                  color: i === 2 ? "#D42B2B" : "#111111",
                  letterSpacing: "-0.015em",
                }}
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ delay: 0.24 + i * 0.11, duration: 0.75, ease: [0.32, 0.72, 0, 1] }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        {/* Tagline */}
        <motion.p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "clamp(14px, 1.6vw, 17px)",
            color: "#555555",
            maxWidth: 540,
            lineHeight: 1.75,
            fontWeight: 400,
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.72, duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
        >
          Electronics &amp; Communication Engineering Student specializing in Data Science at{" "}
          <span style={{ color: "#111111", fontWeight: 600 }}>SRM Institute of Science &amp; Technology</span>.
          Building scalable solutions at the intersection of IoT, Edge AI &amp; Embedded Systems.
        </motion.p>

        {/* Status / Location Badge */}
        <motion.div
          className="flex flex-wrap items-center gap-3 mt-6"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85, duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
        >
          <div
            className="inline-flex items-center gap-3 px-4 py-2"
            style={{ border: "1.5px solid #CCCCCC", backgroundColor: "rgba(255,255,255,0.5)" }}
          >
            <motion.div
              className="w-2 h-2"
              style={{ backgroundColor: "#D42B2B" }}
              whileInView={reduced ? undefined : { opacity: [1, 0.35, 1] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            />
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "11px",
                letterSpacing: "0.2em",
                color: "#333333",
                textTransform: "uppercase",
              }}
            >
              Chennai, India
            </span>
          </div>
          <div
            className="inline-flex items-center gap-2 px-4 py-2"
            style={{ border: "1.5px solid #1B4FD855", backgroundColor: "rgba(27,79,216,0.05)" }}
          >
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "11px",
                letterSpacing: "0.16em",
                color: "#1B4FD8",
                textTransform: "uppercase",
              }}
            >
              Anveshan 2026 Zonal · CVRDE Intern
            </span>
          </div>
        </motion.div>

        {/* Kinetic CTA Buttons with magnetic pull + button-in-button trailing icon */}
        <motion.div
          className="flex flex-wrap gap-4 mt-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.96, duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
        >
          <Magnetic strength={0.22}>
            <motion.button
              onClick={() => scrollTo("#projects")}
              className="group relative flex items-center gap-4 pl-7 pr-2.5 py-2.5"
              style={{
                backgroundColor: "#111111",
                border: "none",
                fontFamily: "var(--font-body)",
                fontWeight: 600,
                fontSize: "13px",
                letterSpacing: "0.14em",
                color: "#FFFFFF",
                textTransform: "uppercase",
              }}
              whileHover={{
                backgroundColor: "#D42B2B",
                boxShadow: "0 12px 30px rgba(212,43,43,0.34)",
              }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.25, ease: [0.32, 0.72, 0, 1] }}
            >
              <span>View Projects</span>
              <span
                className="w-9 h-9 flex items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-105"
                style={{ backgroundColor: "rgba(255,255,255,0.14)" }}
              >
                ↗
              </span>
            </motion.button>
          </Magnetic>

          <Magnetic strength={0.2}>
            <motion.button
              onClick={() => scrollTo("#contact")}
              className="group flex items-center gap-4 pl-7 pr-2.5 py-2.5 relative"
              style={{
                border: "2px solid #111111",
                backgroundColor: "rgba(0,0,0,0)",
                fontFamily: "var(--font-body)",
                fontWeight: 600,
                fontSize: "13px",
                letterSpacing: "0.14em",
                color: "#111111",
                textTransform: "uppercase",
              }}
              whileHover={{
                backgroundColor: "#111111",
                color: "#FFFFFF",
              }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.25, ease: [0.32, 0.72, 0, 1] }}
            >
              <span>Contact Me</span>
              <span
                className="w-9 h-9 flex items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                style={{ backgroundColor: "rgba(17,17,17,0.08)" }}
              >
                →
              </span>
            </motion.button>
          </Magnetic>
        </motion.div>
      </motion.div>

      <SignalGraphic ready={ready} reduced={reduced} pointerX={smoothMouseX} pointerY={smoothMouseY} />

      {/* Scroll-stopping kinetic marquee strip */}
      <div
        className="relative z-10 w-full overflow-hidden py-3.5"
        style={{
          backgroundColor: "#111111",
          borderTop: "2px solid #D42B2B",
        }}
      >
        <div className="marquee-track" style={onScreen ? undefined : { animationPlayState: "paused" }}>
          {[...tickerItems, ...tickerItems].map((item, idx) => (
            <div key={idx} className="flex items-center gap-8 px-4 flex-shrink-0">
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "11px",
                  letterSpacing: "0.24em",
                  color: idx % 3 === 0 ? "#F0C225" : "rgba(255,255,255,0.78)",
                  textTransform: "uppercase",
                  whiteSpace: "nowrap",
                }}
              >
                {item}
              </span>
              <span
                style={{
                  width: 6,
                  height: 6,
                  backgroundColor: idx % 2 === 0 ? "#D42B2B" : "#1B4FD8",
                  display: "inline-block",
                  flexShrink: 0,
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
