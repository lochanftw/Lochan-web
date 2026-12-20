import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ScrollWatermark } from "./ScrollWatermark";

type ProjectCategory = "All" | "AI & Edge" | "IoT & Hardware" | "Data Analytics" | "Embedded";

type ProjectItem = {
  num: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "All">;
  featured?: boolean;
  description: string;
  note?: string;
  tech: string[];
  color: string;
  highlights: string[];
};

const categories: ProjectCategory[] = ["All", "AI & Edge", "IoT & Hardware", "Data Analytics", "Embedded"];

const projects: ProjectItem[] = [
  {
    num: "01",
    title: "KINEX",
    subtitle: "AI Assistive Glove · Edge AI · ISL / USL",
    category: "AI & Edge",
    featured: true,
    description:
      "An affordable, offline, modular, and privacy-focused AI assistive communication system bridging the gap between individuals with speech and hearing impairments and hearing individuals, especially in classrooms. Combines wearable smart gloves (ESP32-S3, flex sensors, 6-axis IMU) with MediaPipe computer vision and multimodal sensor fusion for real-time two-way communication.",
    tech: ["ESP32-S3", "Flex Sensors", "6-Axis IMU", "MediaPipe", "Edge AI", "Sensor Fusion", "TFT Display", "ISL / USL"],
    color: "#1B4FD8",
    highlights: [
      "Converts Indian Sign Language (ISL) into audible Tamil & English speech",
      "Converts spoken language into text on a wrist-mounted TFT display",
      "Universal Sign Language (USL) framework for custom sign registration without full retraining",
      "Low-cost, offline, modular, and privacy-focused for inclusive education",
    ],
  },
  {
    num: "02",
    title: "BlueGround",
    subtitle: "Smart Adaptive Water Purification · IoT · Python",
    category: "IoT & Hardware",
    featured: true,
    description:
      "An intelligent water purification and quality-monitoring system that optimizes treatment based on real-time contamination levels. Integrates IoT sensing, embedded control, Python-based classification, and modular multi-stage filtration across sediment, chemical-block, and reverse osmosis (RO) pathways.",
    note: "Current prototype uses manual filtration-pathway selection, with automated switching planned as a future enhancement.",
    tech: ["IoT", "Embedded Systems", "Python", "Sensor Classification", "Reverse Osmosis", "Modular Filtration", "Solenoid Valve Control"],
    color: "#F0C225",
    highlights: [
      "Monitors pH, turbidity, TDS, electrical conductivity, flow rate, and tank levels",
      "Recommends adaptive treatment pathways to cut wastage, energy use, and filter wear",
      "Fail-safe logic and quality-based dispensing control for reliable operation",
      "Designed for sustainable, resource-efficient water purification",
    ],
  },
  {
    num: "03",
    title: "AquaDot",
    subtitle: "AI · Aquaculture · Edge Computing",
    category: "AI & Edge",
    featured: true,
    description:
      "An AI-driven aquaculture fish health monitoring system running on Raspberry Pi at the edge, tracking water quality, generating health scores, and enabling real-time alerts for fish farmers.",
    tech: ["Python", "Raspberry Pi OS", "PostgreSQL", "Docker", "MQTT", "FastAPI", "PyTest"],
    color: "#D42B2B",
    highlights: [
      "Edge-first solution on Raspberry Pi",
      "Real-time water quality monitoring & AI health scoring",
      "2-day research visit to NIT Puducherry for AquaDot research validation",
      "Scalable cloud-sync architecture",
    ],
  },
  {
    num: "04",
    title: "L.A.D.A",
    subtitle: "AI Assistant · Multi-Platform · Remote Control",
    category: "AI & Edge",
    description:
      "Language Agnostic Digital Assistant — a multi-platform AI assistant with Desktop, Web, CLI, REST API, and WebSocket interfaces, featuring a secure remote-control bridge architecture.",
    tech: ["Python", "TypeScript", "Swift 6.2", "Ollama", "Docker", "PyQT5", "Next.js", "FastAPI"],
    color: "#1B4FD8",
    highlights: [
      "5 interaction modes: Desktop, Web, CLI, API, WebSocket",
      "Remote-control bridge architecture",
      "Modular multi-provider AI framework",
      "Plugin-based extensible architecture",
    ],
  },
  {
    num: "05",
    title: "Smart Medicine Monitor",
    subtitle: "IoT · OCR · Healthcare",
    category: "IoT & Hardware",
    description:
      "An IoT healthcare platform using Raspberry Pi, camera module, OCR, and temperature/humidity sensors to track medicine expiry dates and storage conditions with automated alerts.",
    tech: ["Raspberry Pi", "OCR", "Computer Vision", "Temperature Sensors", "SMS Alerts"],
    color: "#C8C8BE",
    highlights: [
      "Automatic medicine identification via OCR",
      "Expiry date tracking and monitoring",
      "SMS, notification & alarm alert system",
      "Suitable for homes, pharmacies & hospitals",
    ],
  },
  {
    num: "06",
    title: "Smart Parking System",
    subtitle: "RFID · IoT · Cloud Dashboard",
    category: "IoT & Hardware",
    description:
      "An IoT-powered parking management platform that automates vehicle identification and slot monitoring using RFID and ESP32. Features a live cloud dashboard for real-time availability tracking.",
    tech: ["ESP32", "RFID RC522", "WiFi", "Cloud Server", "SQL DB", "Dashboard"],
    color: "#D42B2B",
    highlights: [
      "RFID-based vehicle authentication system",
      "Real-time parking slot occupancy tracking",
      "Live web dashboard for availability monitoring",
      "Scalable low-cost smart city solution",
    ],
  },
  {
    num: "07",
    title: "Health Anomaly Detection",
    subtitle: "ML · Time Series · Wearables",
    category: "AI & Edge",
    description:
      "A machine learning project identifying unusual health patterns from wearable fitness device data using advanced feature extraction, forecasting, and clustering algorithms.",
    tech: ["Python", "TSFresh", "Facebook Prophet", "Scikit-Learn", "K-Means", "DBSCAN"],
    color: "#1B4FD8",
    highlights: [
      "Advanced time-series feature extraction with TSFresh",
      "Forecasting with Facebook Prophet",
      "Clustering: K-Means & DBSCAN with Silhouette Score",
      "Proactive health anomaly identification",
    ],
  },
  {
    num: "08",
    title: "Data Analytics Project & Case Study",
    subtitle: "Edunet Foundation · AICTE–VOIS for Tech University Engagement Program",
    category: "Data Analytics",
    description:
      "Completed a data analytics project and a case study during my Edunet Foundation internship. I applied data analysis and interpretation to practice solving problems and supporting decisions with evidence.",
    tech: ["Data Analysis", "Data Interpretation", "Case Study"],
    color: "#D42B2B",
    highlights: [
      "Completed a hands-on data analytics project during the internship",
      "Completed a case study applying the program’s analytical problem-solving techniques",
    ],
  },
  {
    num: "09",
    title: "LAUNCHXL-F28379D DSP Project",
    subtitle: "CVRDE Avadi · Embedded DSP · Real-Time Control",
    category: "Embedded",
    description:
      "Hands-on embedded engineering project developed during the 2-month winter internship at CVRDE, Avadi (Dec 2026 – Feb 2027). Focused on learning and applying the TMS320F28379D microcontroller/DSP and LAUNCHXL-F28379D Development Board.",
    tech: ["TMS320F28379D", "LAUNCHXL-F28379D", "Embedded C", "Real-Time DSP"],
    color: "#F0C225",
    highlights: [
      "Built as part of the 2-month winter internship at CVRDE, Avadi",
      "Hands-on exploration of TMS320F28379D DSP architecture and peripherals",
      "Developed and tested using the LAUNCHXL-F28379D Development Board",
    ],
  },
];

function ProjectRow({
  p,
  i,
  active,
  onToggle,
}: {
  p: ProjectItem;
  i: number;
  active: boolean;
  onToggle: () => void;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ delay: i * 0.05, duration: 0.45, ease: [0.32, 0.72, 0, 1] }}
      style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}
    >
      {/* Row trigger */}
      <div
        role="button"
        tabIndex={0}
        aria-expanded={active}
        onClick={onToggle}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onToggle();
          }
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="flex items-center justify-between gap-4 px-5 md:px-8 py-6 relative w-full outline-none"
        style={{
          backgroundColor: hovered || active ? "rgba(255,255,255,0.045)" : "rgba(0,0,0,0)",
          transition: "background-color 0.25s cubic-bezier(0.32, 0.72, 0, 1)",
        }}
      >
        {/* Left accent bar */}
        <motion.div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            bottom: 0,
            width: "3px",
            backgroundColor: p.color,
            originY: 0,
          }}
          animate={{ scaleY: hovered || active ? 1 : 0 }}
          transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
        />

        {/* Project info */}
        <div className="flex items-center gap-5 md:gap-8 flex-1 min-w-0">
          <span
            className="tabular-nums flex-shrink-0"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(26px, 4vw, 44px)",
              color: p.color,
              lineHeight: 1,
              minWidth: "48px",
              opacity: hovered || active ? 1 : 0.55,
              transition: "opacity 0.25s ease",
            }}
          >
            {p.num}
          </span>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-3 mb-1">
              <h3
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(20px, 2.6vw, 32px)",
                  color: "#FFFFFF",
                  letterSpacing: "0.02em",
                  lineHeight: 1.05,
                }}
              >
                {p.title}
              </h3>
              {p.featured && (
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "9px",
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    padding: "2px 7px",
                    backgroundColor: `${p.color}22`,
                    border: `1px solid ${p.color}66`,
                    color: p.color,
                  }}
                >
                  Featured
                </span>
              )}
            </div>
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "11px",
                letterSpacing: "0.16em",
                color: p.color,
                textTransform: "uppercase",
              }}
            >
              {p.subtitle}
            </p>
          </div>
        </div>

        {/* Toggle icon in framed badge */}
        <motion.span
          className="flex items-center justify-center flex-shrink-0"
          style={{
            width: 36,
            height: 36,
            border: `1px solid ${hovered || active ? p.color : "rgba(255,255,255,0.16)"}`,
            fontSize: "22px",
            lineHeight: 1,
            color: hovered || active ? p.color : "rgba(255,255,255,0.5)",
            transition: "color 0.25s ease, border-color 0.25s ease",
            userSelect: "none",
          }}
          animate={{ rotate: active ? 45 : 0 }}
          transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
        >
          +
        </motion.span>
      </div>

      {/* Expanded panel */}
      <AnimatePresence initial={false}>
        {active && (
          <motion.div
            key="panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.38, ease: [0.32, 0.72, 0, 1] }}
            style={{ overflow: "hidden" }}
          >
            <div className="px-5 md:px-8 pb-8 pt-2 grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Description + highlights */}
              <div>
                <p
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "14px",
                    lineHeight: 1.75,
                    color: "rgba(255,255,255,0.68)",
                    marginBottom: p.note ? "12px" : "20px",
                  }}
                >
                  {p.description}
                </p>

                {p.note && (
                  <p
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "11px",
                      lineHeight: 1.6,
                      fontStyle: "italic",
                      color: p.color,
                      borderLeft: `2px solid ${p.color}`,
                      paddingLeft: "12px",
                      marginBottom: "20px",
                    }}
                  >
                    {p.note}
                  </p>
                )}

                <div className="flex flex-col gap-2.5">
                  {p.highlights.map((h, hi) => (
                    <div key={hi} className="flex items-start gap-2.5">
                      <div
                        className="mt-2 w-3 h-[2px] flex-shrink-0"
                        style={{ backgroundColor: p.color }}
                      />
                      <span
                        style={{
                          fontFamily: "var(--font-body)",
                          fontSize: "13px",
                          color: "rgba(255,255,255,0.56)",
                          lineHeight: 1.6,
                        }}
                      >
                        {h}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technologies */}
              <div>
                <p
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "10px",
                    letterSpacing: "0.25em",
                    color: "rgba(255,255,255,0.35)",
                    textTransform: "uppercase",
                    marginBottom: "14px",
                  }}
                >
                  Technologies
                </p>
                <div className="flex flex-wrap gap-2">
                  {p.tech.map((t, ti) => (
                    <motion.span
                      key={ti}
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "11px",
                        padding: "5px 12px",
                        borderWidth: "1px",
                        borderStyle: "solid",
                        borderColor: `${p.color}55`,
                        color: "rgba(255,255,255,0.72)",
                        letterSpacing: "0.08em",
                        display: "inline-block",
                      }}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: ti * 0.035, ease: [0.32, 0.72, 0, 1] }}
                    >
                      {t}
                    </motion.span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function Projects() {
  const [active, setActive] = useState<string | null>("01");
  const [filter, setFilter] = useState<ProjectCategory>("All");

  const filtered = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section
      id="projects"
      className="relative py-32 overflow-hidden"
      style={{ backgroundColor: "#111111" }}
    >
      <ScrollWatermark text="WORKS" dark />
      {/* Suprematist decorations */}
      <div className="absolute top-0 left-0 w-full h-[3px]" style={{ backgroundColor: "#D42B2B" }} />
      <div className="absolute top-12 left-0 w-6 h-32" style={{ backgroundColor: "#1B4FD8", opacity: 0.4 }} />
      <div className="absolute bottom-20 right-0 w-24 h-6" style={{ backgroundColor: "#F0C225", opacity: 0.3 }} />
      <div
        className="absolute top-0 left-0 w-[500px] h-[500px] pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(212,43,43,0.07) 0%, transparent 70%)", borderRadius: "50%" }}
      />

      <div className="relative z-10 px-6 md:px-16 lg:px-24 max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="flex items-center gap-4 mb-6"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
        >
          <div className="w-12 h-[2px]" style={{ backgroundColor: "#D42B2B" }} />
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
              letterSpacing: "0.3em",
              color: "rgba(255,255,255,0.45)",
              textTransform: "uppercase",
            }}
          >
            04 / Projects
          </span>
        </motion.div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div className="overflow-hidden">
            <motion.h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(56px, 9vw, 100px)",
                lineHeight: 0.9,
                color: "#FFFFFF",
                letterSpacing: "0.01em",
              }}
              initial={{ y: "100%" }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.32, 0.72, 0, 1] }}
            >
              SELECTED
              <br />
              <span style={{ color: "#D42B2B" }}>WORKS</span>
            </motion.h2>
          </div>

          {/* Animated filter tabs with live counts */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const selected = filter === cat;
              const count = cat === "All" ? projects.length : projects.filter((p) => p.category === cat).length;
              return (
                <button
                  key={cat}
                  onClick={() => {
                    setFilter(cat);
                    setActive(null);
                  }}
                  className="relative px-4 py-2 overflow-hidden"
                  style={{
                    border: "1px solid rgba(255,255,255,0.14)",
                    backgroundColor: "transparent",
                    fontFamily: "var(--font-mono)",
                    fontSize: "10px",
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                    color: selected ? "#FFFFFF" : "rgba(255,255,255,0.55)",
                    transition: "color 0.2s ease",
                  }}
                >
                  {selected && (
                    <motion.span
                      layoutId="projectFilterActive"
                      className="absolute inset-0"
                      style={{ backgroundColor: "#D42B2B" }}
                      transition={{ type: "spring", stiffness: 320, damping: 28 }}
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-2">
                    <span>{cat}</span>
                    <span className="tabular-nums opacity-65">{count}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects list */}
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => (
              <ProjectRow
                key={p.num}
                p={p}
                i={i}
                active={active === p.num}
                onToggle={() => setActive(active === p.num ? null : p.num)}
              />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
