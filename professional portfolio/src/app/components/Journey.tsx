import { useRef } from "react";
import { motion, useInView, useScroll, useSpring, useTransform } from "motion/react";
import { ScrollWatermark } from "./ScrollWatermark";

const milestones = [
  {
    year: "2024",
    title: "The Spark",
    subtitle: "SRM Institute of Science & Technology",
    description: "Began B.Tech in Electronics & Communication Engineering with Data Science specialization. Started mastering Python, C, Arduino, and hardware fundamentals. The foundation of everything.",
    color: "#D42B2B",
    shape: "circle",
    tags: ["Python", "C", "Arduino", "Electronics"],
  },
  {
    year: "2024",
    title: "First Build",
    subtitle: "Smart Parking System",
    description: "Built my first major IoT project — an RFID-based smart parking system with ESP32, cloud infrastructure, SQL database, and a real-time web dashboard. Hardware meets software for the first time.",
    color: "#1B4FD8",
    shape: "square",
    tags: ["ESP32", "RFID", "SQL", "IoT", "Cloud"],
  },
  {
    year: "2025",
    title: "Data Chapter",
    subtitle: "Beau Roi Technologies Pvt. Ltd.",
    description: "Completed a 4-week data analytics internship. Cleaned and preprocessed 4000+ datasets, built Power BI dashboards, and delivered actionable business insights from complex data.",
    color: "#F0C225",
    shape: "circle",
    tags: ["Power BI", "Data Analytics", "Python", "EDA"],
  },
  {
    year: "2025",
    title: "Virtual Growth",
    subtitle: "Infosys Springboard",
    description: "Completed an 8-week virtual Python internship, contributing to 4 project milestones and building automation scripts that delivered 87% efficiency improvements in task execution.",
    color: "#AAAAAA",
    shape: "square",
    tags: ["Python", "Automation", "Problem Solving"],
  },
  {
    year: "2025",
    title: "Industrial Exposure",
    subtitle: "Hyundai Motor India Limited",
    description: "2-week in-plant training at one of India's largest automotive manufacturers. Observed quality control, production workflows, and engineering operations at industrial scale.",
    color: "#D42B2B",
    shape: "circle",
    tags: ["Manufacturing", "Quality Control", "Industrial Engineering"],
  },
  {
    year: "2026",
    title: "AquaDot Research Visit",
    subtitle: "2-Day Research Visit · NIT Puducherry",
    description: "Completed a 2-day visit to NIT Puducherry for research purposes on AquaDot — gathering academic insight and exploring approaches to strengthen edge-based aquaculture monitoring and system validation.",
    color: "#1B4FD8",
    shape: "circle",
    tags: ["AquaDot", "Research Visit", "Edge AI", "Aquaculture"],
  },
  {
    year: "2026",
    title: "The AI Leap",
    subtitle: "L.A.D.A — Language Agnostic Digital Assistant",
    description: "Contributed to a multi-platform AI assistant supporting Desktop, Web, CLI, REST API, and WebSocket interfaces. Implemented a remote-control bridge architecture using Python, TypeScript, Swift, and Docker.",
    color: "#1B4FD8",
    shape: "square",
    tags: ["Python", "TypeScript", "Swift", "Docker", "FastAPI", "Ollama"],
  },
  {
    year: "2026",
    title: "The Ocean",
    subtitle: "AquaDot — Aquaculture Fish Health Monitoring",
    description: "Built an AI-driven edge computing system on Raspberry Pi for fish farm monitoring — tracking water quality, health scores, and environmental alerts in real time using MQTT and PostgreSQL.",
    color: "#F0C225",
    shape: "circle",
    tags: ["Raspberry Pi", "MQTT", "PostgreSQL", "Docker", "FastAPI"],
  },
  {
    year: "2026",
    title: "Health Tech",
    subtitle: "Smart Medicine Monitoring System",
    description: "Developed an IoT healthcare platform using Raspberry Pi, OCR, and computer vision to track medicine expiry dates and storage conditions. Sends SMS and alarm alerts to prevent expired medicine use.",
    color: "#D42B2B",
    shape: "square",
    tags: ["Raspberry Pi", "OCR", "Computer Vision", "IoT", "Healthcare"],
  },
  {
    year: "2026",
    title: "KINEX",
    subtitle: "AI-Powered Assistive Communication System",
    description: "Built an affordable, offline, modular, and privacy-focused assistive communication system bridging the gap between individuals with speech and hearing impairments and hearing individuals, especially in educational environments. Combines a wearable smart glove (ESP32-S3, flex sensors, 6-axis IMU) with MediaPipe computer vision, Edge AI, and multimodal sensor fusion for real-time two-way communication — converting Indian Sign Language (ISL) into audible Tamil & English speech and spoken language into text on a wrist-mounted TFT screen. Features a Universal Sign Language (USL) framework so teachers can register custom signs without retraining the entire AI model.",
    color: "#1B4FD8",
    shape: "circle",
    tags: ["ESP32-S3", "MediaPipe", "Edge AI", "Sensor Fusion", "ISL / USL", "TFT Display"],
  },
  {
    year: "2026",
    title: "BlueGround",
    subtitle: "Smart Adaptive Water Purification System",
    description: "Engineered an intelligent water purification and quality-monitoring system integrating IoT sensing, embedded systems, Python-based classification, and modular multi-stage filtration. Monitors pH, turbidity, TDS, electrical conductivity, water flow, and tank levels to recommend an optimal pathway across sediment filtration, chemical-block filtration, and reverse osmosis (RO) — reducing wastage, energy use, and filter degradation with fail-safe dispensing control.",
    note: "Current prototype uses manual filtration-pathway selection, with automated switching planned as a future enhancement.",
    color: "#F0C225",
    shape: "square",
    tags: ["IoT", "Python", "Reverse Osmosis", "Classification", "Modular Filtration", "Solenoid Control"],
  },
  {
    year: "2026",
    title: "Anveshan 2026",
    subtitle: "Zonal Level · Osmania University, Hyderabad",
    description: "Represented SRM University at Osmania University, Hyderabad for research and innovation under the Engineering and Technology track at the Zonal Level Anveshan 2026 competition.",
    color: "#D42B2B",
    shape: "circle",
    tags: ["SRM University", "Research & Innovation", "Engineering & Tech", "Zonal Level"],
  },
  {
    title: "Data Analytics Internship",
    subtitle: "Edunet Foundation · AICTE–VOIS for Tech University Engagement Program",
    description: "Completed a data analytics project and a case study as part of the internship. The program gave me hands-on practice analyzing data, interpreting findings, and using evidence to support decisions.",
    color: "#F0C225",
    shape: "circle",
    tags: ["Data Analytics", "Data Interpretation", "Case Study"],
  },
  {
    year: "2026–27",
    title: "Winter Internship",
    subtitle: "CVRDE, Avadi · Dec 2026 – Feb 2027 (Week 1)",
    description: "Completed a 2-month winter internship at CVRDE, Avadi where I learned about the TMS320F28379D DSP and the LAUNCHXL-F28379D Development Board, and built a hands-on project related to it.",
    color: "#1B4FD8",
    shape: "square",
    tags: ["CVRDE", "TMS320F28379D", "LAUNCHXL-F28379D", "Embedded DSP"],
  },
];

type Milestone = {
  year?: string;
  title: string;
  subtitle: string;
  description: string;
  note?: string;
  color: string;
  shape: string;
  tags: string[];
};

function ShapeMarker({ color, shape }: { color: string; shape: string }) {
  return (
    <div
      style={{
        width: 48,
        height: 48,
        backgroundColor: color,
        borderRadius: shape === "circle" ? "50%" : 0,
        border: "4px solid #0A0A08",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      <div
        style={{
          width: 12,
          height: 12,
          backgroundColor: "rgba(0,0,0,0.35)",
          borderRadius: shape === "circle" ? "50%" : 0,
        }}
      />
    </div>
  );
}

function YearLabel({ item }: { item: Milestone }) {
  if (!item.year) return null;
  return (
    <div>
      <span
        className="tabular-nums"
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(54px, 6vw, 84px)",
          lineHeight: 1,
          color: "rgba(255,255,255,0.08)",
          display: "block",
          letterSpacing: "0.02em",
        }}
      >
        {item.year}
      </span>
    </div>
  );
}

function ContentCard({ item, rightAlign }: { item: Milestone; rightAlign?: boolean }) {
  return (
    <motion.div
      className="relative p-6 md:p-7 overflow-hidden"
      style={{
        backgroundColor: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,0.09)",
      }}
      whileHover={{
        y: -4,
        backgroundColor: "rgba(255,255,255,0.075)",
        borderColor: `${item.color}66`,
      }}
      transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
    >
      {/* Accent bar */}
      <div
        className="absolute top-0 bottom-0 w-1"
        style={{
          backgroundColor: item.color,
          left: rightAlign ? "auto" : 0,
          right: rightAlign ? 0 : "auto",
        }}
      />

      <div className={rightAlign ? "text-right" : "text-left"}>
        {item.year && <span
          className="tabular-nums"
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "10px",
            letterSpacing: "0.25em",
            color: item.color,
            textTransform: "uppercase",
            display: "block",
            marginBottom: "6px",
          }}
        >
          {item.year}
        </span>}

        <h3
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "28px",
            color: "#FFFFFF",
            letterSpacing: "0.03em",
            marginBottom: "4px",
          }}
        >
          {item.title}
        </h3>

        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "12px",
            fontWeight: 500,
            color: item.color,
            marginBottom: "10px",
            letterSpacing: "0.05em",
          }}
        >
          {item.subtitle}
        </p>

        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "13px",
            lineHeight: 1.72,
            color: "rgba(255,255,255,0.62)",
            marginBottom: item.note ? "10px" : "14px",
          }}
        >
          {item.description}
        </p>

        {item.note && (
          <p
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
              lineHeight: 1.6,
              color: `${item.color}`,
              fontStyle: "italic",
              marginBottom: "14px",
              padding: rightAlign ? "6px 10px 6px 0" : "6px 0 6px 10px",
              borderLeft: rightAlign ? "none" : `2px solid ${item.color}66`,
              borderRight: rightAlign ? `2px solid ${item.color}66` : "none",
            }}
          >
            {item.note}
          </p>
        )}

        <div
          className="flex flex-wrap gap-1.5"
          style={{ justifyContent: rightAlign ? "flex-end" : "flex-start" }}
        >
          {item.tags.map((tag) => (
            <span
              key={tag}
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "9px",
                letterSpacing: "0.14em",
                padding: "3px 8px",
                border: `1px solid ${item.color}55`,
                color: "rgba(255,255,255,0.52)",
                textTransform: "uppercase",
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function MilestoneCard({ item, index }: { item: Milestone; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const isLeft = index % 2 === 0;

  return (
    <div ref={ref} className="relative flex items-center justify-center mb-12 md:mb-20">
      {/* Timeline center marker */}
      <motion.div
        className="absolute left-1/2 -translate-x-1/2 z-20"
        initial={{ scale: 0, opacity: 0 }}
        animate={inView ? { scale: 1, opacity: 1 } : {}}
        transition={{ delay: 0.15, type: "spring", damping: 18, stiffness: 260 }}
      >
        <motion.div
          whileInView={item.shape === "square" ? { rotate: [0, 4, -4, 0] } : undefined}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ShapeMarker color={item.color} shape={item.shape} />
        </motion.div>
      </motion.div>

      {/* Content card grid */}
      <div className="w-full grid grid-cols-2 gap-8 items-center">
        {/* Left column */}
        <div className={isLeft ? "pr-16 text-right" : "order-2 pl-16 text-left"}>
          {isLeft ? (
            <motion.div
              initial={{ opacity: 0, x: -48 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.08, duration: 0.7, ease: [0.32, 0.72, 0, 1] }}
            >
              <ContentCard item={item} />
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, x: -32 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.1, duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
            >
              <YearLabel item={item} />
            </motion.div>
          )}
        </div>

        {/* Right column */}
        <div className={isLeft ? "order-2 pl-16" : "pr-16 text-right"}>
          {!isLeft ? (
            <motion.div
              initial={{ opacity: 0, x: 48 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.08, duration: 0.7, ease: [0.32, 0.72, 0, 1] }}
            >
              <ContentCard item={item} rightAlign />
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, x: 32 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.1, duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
            >
              <YearLabel item={item} />
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}

export function Journey() {
  const headerRef = useRef(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const inView = useInView(headerRef, { once: true, margin: "-100px" });
  const { scrollYProgress } = useScroll({
    target: lineRef,
    offset: ["start center", "end center"],
  });
  const spineScaleY = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });
  const pulseHeadY = useTransform(spineScaleY, (v) => `${v * 100}%`);

  return (
    <section
      id="journey"
      className="py-32 overflow-hidden"
      style={{ position: "relative", backgroundColor: "#0A0A08" }}
    >
      <ScrollWatermark text="MY STORY" dark direction="right" />
      {/* Suprematist bg shapes */}
      <div className="absolute top-0 left-0 w-full h-[3px]" style={{ backgroundColor: "#D42B2B" }} />
      <div className="absolute top-16 right-0 w-48 h-6 opacity-25" style={{ backgroundColor: "#1B4FD8" }} />
      <div className="absolute bottom-20 left-0 w-32 h-3 opacity-15" style={{ backgroundColor: "#F0C225" }} />
      <div className="absolute bottom-0 right-32 w-6 h-48 opacity-15" style={{ backgroundColor: "#D42B2B" }} />
      {/* Ambient glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(212,43,43,0.08) 0%, transparent 70%)", borderRadius: "50%" }} />

      <div className="relative z-10 px-8 md:px-16 lg:px-24 max-w-7xl mx-auto">
        {/* Section header */}
        <div ref={headerRef} className="text-center mb-24">
          <motion.div
            className="flex items-center justify-center gap-4 mb-6"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="w-12 h-[2px]" style={{ backgroundColor: "#D42B2B" }} />
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "11px",
                letterSpacing: "0.3em",
                color: "rgba(255,255,255,0.4)",
                textTransform: "uppercase",
              }}
            >
              02 / Journey
            </span>
            <div className="w-12 h-[2px]" style={{ backgroundColor: "#D42B2B" }} />
          </motion.div>

          <div className="overflow-hidden">
            <motion.h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(56px, 10vw, 110px)",
                lineHeight: 0.9,
                color: "#FFFFFF",
                letterSpacing: "0.02em",
              }}
              initial={{ y: "100%" }}
              animate={inView ? { y: 0 } : {}}
              transition={{ type: "spring", damping: 24, delay: 0.1 }}
            >
              MY STORY
            </motion.h2>
          </div>

          <motion.p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "15px",
              color: "rgba(255,255,255,0.5)",
              maxWidth: 480,
              margin: "16px auto 0",
              lineHeight: 1.7,
            }}
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4 }}
          >
            From curiosity to creation — a timeline of milestones that shaped who I am.
          </motion.p>
        </div>

        {/* Desktop timeline */}
        <div ref={lineRef} className="relative hidden md:block">
          <div
            className="absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-[2px]"
            style={{ backgroundColor: "rgba(255,255,255,0.08)" }}
          >
            {/* Scroll-linked crimson spine fill */}
            <motion.div
              className="w-full h-full absolute top-0"
              style={{ backgroundColor: "#D42B2B", originY: 0, scaleY: spineScaleY }}
            />
            {/* Glowing scroll-head dot tracking exact tip of crimson spine */}
            <motion.div
              className="absolute inset-y-0 left-1/2 -translate-x-1/2 pointer-events-none"
              style={{ y: pulseHeadY }}
            >
              <div
                className="w-3.5 h-3.5 rounded-full -translate-y-1/2"
                style={{
                  backgroundColor: "#F0C225",
                  boxShadow: "0 0 14px rgba(240,194,37,0.85), 0 0 28px rgba(212,43,43,0.55)",
                }}
              />
            </motion.div>
          </div>

          {milestones.map((item, i) => (
            <MilestoneCard key={i} item={item} index={i} />
          ))}
        </div>

        {/* Mobile timeline */}
        <div className="md:hidden space-y-8">
          {milestones.map((item, i) => (
            <motion.div
              key={i}
              className="relative pl-8"
              style={{ borderLeft: `2px solid ${item.color}` }}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: 0.06, duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
            >
              <div
                className="absolute left-0 top-6 -translate-x-1/2 w-4 h-4"
                style={{
                  backgroundColor: item.color,
                  borderRadius: item.shape === "circle" ? "50%" : 0,
                }}
              />
              <div
                className="p-5"
                style={{
                  backgroundColor: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                {item.year && <span
                  className="tabular-nums"
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "10px",
                    color: item.color,
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                  }}
                >
                  {item.year}
                </span>}
                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "24px",
                    color: "#FFFFFF",
                    margin: "4px 0",
                  }}
                >
                  {item.title}
                </h3>
                <p
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "12px",
                    fontWeight: 500,
                    color: item.color,
                    marginBottom: "8px",
                  }}
                >
                  {item.subtitle}
                </p>
                <p
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "13px",
                    color: "rgba(255,255,255,0.62)",
                    lineHeight: 1.65,
                    marginBottom: item.note ? "8px" : "12px",
                  }}
                >
                  {item.description}
                </p>
                {item.note && (
                  <p
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "11px",
                      color: item.color,
                      fontStyle: "italic",
                      lineHeight: 1.55,
                      marginBottom: "12px",
                    }}
                  >
                    {item.note}
                  </p>
                )}
                <div className="flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "9px",
                        letterSpacing: "0.12em",
                        padding: "2px 7px",
                        border: `1px solid ${item.color}55`,
                        color: "rgba(255,255,255,0.5)",
                        textTransform: "uppercase",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
