import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { ScrollWatermark } from "./ScrollWatermark";

const skillGroups = [
  {
    category: "Programming",
    color: "#D42B2B",
    skills: [
      { name: "Python", level: 75 },
      { name: "SQL", level: 70 },
      { name: "C", level: 40 },
    ],
  },
  {
    category: "AI & Data Science",
    color: "#1B4FD8",
    skills: [
      { name: "Machine Learning", level: 65 },
      { name: "Power BI", level: 70 },
      { name: "Data Analytics", level: 75 },
      { name: "Edge AI & MediaPipe", level: 62 },
      { name: "TSFresh", level: 60 },
      { name: "Scikit-learn", level: 65 },
      { name: "Facebook Prophet", level: 60 },
    ],
  },
  {
    category: "IoT & Embedded",
    color: "#F0C225",
    skills: [
      { name: "IoT Systems", level: 85 },
      { name: "Arduino", level: 70 },
      { name: "ESP32 / ESP32-S3", level: 74 },
      { name: "Raspberry Pi", level: 68 },
      { name: "TMS320F28379D (DSP)", level: 60 },
      { name: "Sensor Fusion & IMU", level: 64 },
      { name: "MQTT", level: 65 },
      { name: "RFID Systems", level: 70 },
    ],
  },
  {
    category: "Cloud & Databases",
    color: "#D42B2B",
    skills: [
      { name: "MySQL", level: 70 },
      { name: "PostgreSQL", level: 65 },
      { name: "Docker", level: 60 },
      { name: "FastAPI", level: 62 },
    ],
  },
  {
    category: "Dev Tools",
    color: "#111111",
    skills: [
      { name: "GitHub", level: 78 },
      { name: "VS Code", level: 85 },
      { name: "Figma", level: 65 },
    ],
  },
];

function SkillBar({ name, level, color, delay }: { name: string; level: number; color: string; delay: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <div ref={ref} className="mb-5">
      <div className="flex justify-between items-center mb-1.5">
        <span
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "13px",
            fontWeight: 500,
            color: "#222222",
            letterSpacing: "0.03em",
          }}
        >
          {name}
        </span>
        <motion.span
          className="tabular-nums"
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "11px",
            color: color === "#F0C225" ? "#9C7A00" : color,
          }}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: delay + 0.4 }}
        >
          {level}%
        </motion.span>
      </div>
      <div className="w-full h-[3px] overflow-hidden" style={{ backgroundColor: "#E8E8E0" }}>
        <motion.div
          className="relative h-full"
          style={{ backgroundColor: color, transformOrigin: "left" }}
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: level / 100 } : {}}
          transition={{ delay, duration: 0.9, ease: [0.32, 0.72, 0, 1] }}
        />
      </div>
    </div>
  );
}

export function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="relative py-32 overflow-hidden" style={{ backgroundColor: "#FAFAF7" }}>
      <ScrollWatermark text="ARSENAL" />
      {/* Suprematist decorations */}
      <div className="absolute top-0 left-0 w-full h-[3px]" style={{ backgroundColor: "#111111" }} />
      <div className="absolute top-0 right-0 w-3 h-40" style={{ backgroundColor: "#D42B2B" }} />
      <div className="absolute bottom-0 left-20 w-64 h-3" style={{ backgroundColor: "#1B4FD8" }} />

      <div className="relative z-10 px-8 md:px-16 lg:px-24 max-w-7xl mx-auto">
        {/* Header */}
        <div ref={ref} className="mb-20">
          <motion.div
            className="flex items-center gap-4 mb-8"
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <div className="w-12 h-[3px]" style={{ backgroundColor: "#D42B2B" }} />
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "11px",
                letterSpacing: "0.3em",
                color: "#6B6B6B",
                textTransform: "uppercase",
              }}
            >
              03 / Skills
            </span>
          </motion.div>

          <div className="overflow-hidden">
            <motion.h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(56px, 9vw, 100px)",
                lineHeight: 0.9,
                color: "#111111",
                letterSpacing: "0.01em",
              }}
              initial={{ y: "100%" }}
              animate={inView ? { y: 0 } : {}}
              transition={{ type: "spring", damping: 24, delay: 0.1 }}
            >
              TECHNICAL
              <br />
              <span style={{ color: "#D42B2B" }}>ARSENAL</span>
            </motion.h2>
          </div>
        </div>

        {/* Skills grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group, gi) => (
            <motion.div
              key={gi}
              className="relative p-7 overflow-hidden"
              style={{
                border: "1.5px solid #E8E8E0",
                backgroundColor: "rgba(255,255,255,0.55)",
              }}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: gi * 0.08, duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
              whileHover={{ y: -4, borderColor: group.color }}
            >
              {/* Top corner accent */}
              <div
                className="absolute top-0 right-0 w-10 h-[3px]"
                style={{ backgroundColor: group.color }}
              />
              {/* Category header */}
              <div className="flex items-center gap-3 mb-6">
                <motion.div
                  className="w-4 h-4"
                  style={{ backgroundColor: group.color }}
                  whileHover={{ rotate: 90 }}
                  transition={{ type: "spring", stiffness: 320, damping: 20 }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "13px",
                    fontWeight: 700,
                    letterSpacing: "0.15em",
                    color: "#111111",
                    textTransform: "uppercase",
                  }}
                >
                  {group.category}
                </span>
              </div>

              {/* Skill bars */}
              {group.skills.map((skill, si) => (
                <SkillBar
                  key={si}
                  name={skill.name}
                  level={skill.level}
                  color={group.color}
                  delay={gi * 0.08 + si * 0.06}
                />
              ))}
            </motion.div>
          ))}
        </div>

        {/* Animated DSP-inspired Suprematist harmonic bar strip */}
        <motion.div
          className="mt-20 flex items-end gap-2.5 h-16 overflow-hidden"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.35 }}
        >
          {[
            { w: 120, h: 10, color: "#D42B2B" },
            { w: 10, h: 48, color: "#111111" },
            { w: 10, h: 30, color: "#1B4FD8" },
            { w: 10, h: 56, color: "#D42B2B" },
            { w: 68, h: 10, color: "#1B4FD8" },
            { w: 10, h: 40, color: "#F0C225" },
            { w: 10, h: 60, color: "#111111" },
            { w: 10, h: 28, color: "#D42B2B" },
            { w: 96, h: 10, color: "#F0C225" },
            { w: 10, h: 44, color: "#1B4FD8" },
            { w: 10, h: 52, color: "#111111" },
          ].map((s, i) => (
            <motion.div
              key={i}
              style={{ width: s.w, height: s.h, backgroundColor: s.color, flexShrink: 0, originY: 1 }}
              whileInView={
                s.h > s.w
                  ? { scaleY: [0.45, 1, 0.65, 0.9, 0.45] }
                  : { scaleX: [0.88, 1, 0.92, 1, 0.88] }
              }
              transition={{
                duration: 2.6 + (i % 4) * 0.45,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.12,
              }}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
