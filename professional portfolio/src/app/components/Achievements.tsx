import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "motion/react";
import { ScrollWatermark } from "./ScrollWatermark";

const stats = [
  { value: 9.78, suffix: "", label: "CGPA", sublabel: "Out of 10.00", color: "#D42B2B" },
  { value: 6, suffix: "+", label: "Hackathons", sublabel: "National & Collegiate", color: "#1B4FD8" },
  { value: 3, suffix: "", label: "Tech Wins", sublabel: "Technical Events", color: "#F0C225" },
  { value: 8, suffix: "", label: "Projects", sublabel: "Real-World Solutions", color: "#AAAAAA" },
];

const hackathons = [
  { name: "Smart India Hackathon 2024", year: "2024", color: "#D42B2B" },
  { name: "Smart India Hackathon 2025", year: "2025", color: "#D42B2B" },
  { name: "Bharat Build Hackathon", year: "2025", color: "#1B4FD8" },
  { name: "IBM Z Datathon", year: "2025", color: "#F0C225" },
  { name: "Datathon 2026", year: "2026", color: "#1B4FD8" },
  { name: "SA Engineering Hackathon 2026", year: "2026", color: "#AAAAAA" },
];

function CountUp({ to, decimals = 0 }: { to: number; decimals?: number }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  useEffect(() => {
    if (!inView) return;
    const duration = 1100;
    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      // Cubic ease-out for weighted deceleration
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(to * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setVal(to);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, to]);

  return (
    <span ref={ref} className="tabular-nums">
      {decimals > 0 ? val.toFixed(decimals) : Math.floor(val)}
    </span>
  );
}

function StatCard({ stat, index }: { stat: (typeof stats)[0]; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      className="relative overflow-hidden"
      style={{
        border: "1.5px solid",
        borderColor: hovered ? stat.color : "rgba(255,255,255,0.09)",
        backgroundColor: hovered ? "rgba(255,255,255,0.045)" : "rgba(255,255,255,0.02)",
        transition: "border-color 0.28s cubic-bezier(0.32, 0.72, 0, 1), background-color 0.28s ease",
      }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ delay: index * 0.1, duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
      whileHover={{ y: -5 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Color top bar */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-1"
        style={{ backgroundColor: stat.color, originX: 0 }}
        animate={{ scaleX: hovered ? 1 : 0.28 }}
        transition={{ duration: 0.38, ease: [0.32, 0.72, 0, 1] }}
      />

      {/* Subtle radial vector accent behind the hero CGPA card */}
      {index === 0 && (
        <motion.svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          className="absolute -right-6 -bottom-6 w-28 h-28 pointer-events-none opacity-25"
          whileInView={{ rotate: 360 }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        >
          <circle
            cx="50"
            cy="50"
            r="42"
            fill="none"
            stroke="#D42B2B"
            strokeWidth="1.5"
            strokeDasharray="10 6"
          />
          <circle cx="50" cy="50" r="30" fill="none" stroke="#F0C225" strokeWidth="1" strokeDasharray="4 6" />
        </motion.svg>
      )}

      <div className="relative z-10 p-7 md:p-8">
        <div
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(48px, 6vw, 72px)",
            lineHeight: 1,
            color: stat.color,
            marginBottom: "4px",
          }}
        >
          <CountUp to={stat.value} decimals={stat.value % 1 !== 0 ? 2 : 0} />
          {stat.suffix}
        </div>

        <p
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "20px",
            color: "#FFFFFF",
            letterSpacing: "0.04em",
            marginBottom: "4px",
          }}
        >
          {stat.label}
        </p>

        <p
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "10px",
            letterSpacing: "0.2em",
            color: "rgba(255,255,255,0.4)",
            textTransform: "uppercase",
          }}
        >
          {stat.sublabel}
        </p>
      </div>
    </motion.div>
  );
}

function HackathonBadge({ h, index }: { h: (typeof hackathons)[0]; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      className="flex items-center gap-2 px-4 py-2.5"
      style={{
        border: "1.5px solid",
        /* CSS transition for border/bg to avoid Motion NaN interpolation */
        borderColor: hovered ? h.color : `${h.color}40`,
        backgroundColor: hovered ? `${h.color}18` : "rgba(0,0,0,0)",
        transition: "border-color 0.2s ease, background-color 0.2s ease",
      }}
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.4 + index * 0.07 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="w-2 h-2" style={{ backgroundColor: h.color }} />
      <span
        style={{
          fontFamily: "var(--font-body)",
          fontSize: "13px",
          fontWeight: 500,
          color: "rgba(255,255,255,0.7)",
        }}
      >
        {h.name}
      </span>
      <span
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "10px",
          color: h.color,
          letterSpacing: "0.1em",
        }}
      >
        {h.year}
      </span>
    </motion.div>
  );
}

export function Achievements() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="achievements"
      className="relative py-32 overflow-hidden"
      style={{ backgroundColor: "#0A0A08" }}
    >
      <ScrollWatermark text="RECORDS" dark direction="right" />
      {/* Suprematist decorations */}
      <div className="absolute top-0 left-0 w-full h-[3px]" style={{ backgroundColor: "#F0C225" }} />
      <div className="absolute top-16 right-0 w-3 h-48" style={{ backgroundColor: "#D42B2B" }} />
      <div className="absolute bottom-0 left-0 w-full h-[3px]" style={{ backgroundColor: "#1B4FD8" }} />
      {/* Ambient glow */}
      <div className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(240,194,37,0.06) 0%, transparent 70%)", borderRadius: "50%" }} />

      <div className="relative z-10 px-8 md:px-16 lg:px-24 max-w-7xl mx-auto">
        {/* Header */}
        <div ref={ref}>
          <motion.div
            className="flex items-center gap-4 mb-8"
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <div className="w-12 h-[2px]" style={{ backgroundColor: "#F0C225" }} />
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "11px",
                letterSpacing: "0.3em",
                color: "rgba(255,255,255,0.4)",
                textTransform: "uppercase",
              }}
            >
              06 / Achievements
            </span>
          </motion.div>

          <div className="overflow-hidden mb-20">
            <motion.h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(48px, 8vw, 90px)",
                lineHeight: 0.9,
                color: "#FFFFFF",
                letterSpacing: "0.01em",
              }}
              initial={{ y: "100%" }}
              animate={inView ? { y: 0 } : {}}
              transition={{ type: "spring", damping: 24, delay: 0.1 }}
            >
              MILESTONES
              <br />
              <span style={{ color: "#F0C225" }}>&amp; RECORDS</span>
            </motion.h2>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-20">
          {stats.map((stat, i) => (
            <StatCard key={i} stat={stat} index={i} />
          ))}
        </div>

        {/* Hackathons */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <p
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
              letterSpacing: "0.3em",
              color: "rgba(255,255,255,0.4)",
              textTransform: "uppercase",
              marginBottom: "16px",
            }}
          >
            Hackathon Participations
          </p>

          <div className="flex flex-wrap gap-3">
            {hackathons.map((h, i) => (
              <HackathonBadge key={i} h={h} index={i} />
            ))}
          </div>

          {/* Additional achievements */}
          <div className="mt-8 flex flex-wrap gap-4">
            {[
              "Represented SRM University · Anveshan 2026 Zonal Level (Osmania University, Hyderabad)",
              "Winner of 3 Technical Events",
              "Winner of 1 Non-Technical Event",
              "Multiple Real-World IoT, Edge AI & Embedded Solutions",
            ].map((a, i) => (
              <motion.div
                key={i}
                className="flex items-center gap-3 px-6 py-3"
                style={{ backgroundColor: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.45 + i * 0.08, ease: [0.32, 0.72, 0, 1] }}
                whileHover={{ y: -2, borderColor: "rgba(240,194,37,0.45)" }}
              >
                <div className="w-2 h-2 flex-shrink-0" style={{ backgroundColor: i === 0 ? "#D42B2B" : "#F0C225" }} />
                <span
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "13px",
                    fontWeight: 500,
                    color: "rgba(255,255,255,0.7)",
                  }}
                >
                  {a}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
