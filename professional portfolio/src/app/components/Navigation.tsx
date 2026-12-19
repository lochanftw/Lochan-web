import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "motion/react";
import { Magnetic } from "./Magnetic";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Journey", href: "#journey" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

function smoothScroll(href: string) {
  const el = document.querySelector(href);
  if (el) el.scrollIntoView({ behavior: "auto" });
}

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const { scrollYProgress } = useScroll();
  const progressScaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 32, restDelta: 0.001 });

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeOnResize = () => { if (desktop.matches) setMenuOpen(false); };
    desktop.addEventListener("change", closeOnResize);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      desktop.removeEventListener("change", closeOnResize);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      const sections = navLinks.map((l) => l.href.slice(1));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 120) {
          setActiveSection(sections[i]);
          return;
        }
      }
      if (window.scrollY < 60) setActiveSection("");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    smoothScroll(href);
  };

  return (
    <>
      {/* Top scroll-linked crimson progress rail */}
      <div
        className="fixed top-0 left-0 right-0 z-[100]"
        style={{ height: "3px", backgroundColor: "rgba(212,43,43,0.18)" }}
      >
        <motion.div
          className="h-full w-full"
          style={{ backgroundColor: "#D42B2B", transformOrigin: "left", scaleX: progressScaleX }}
        />
      </div>

      <motion.nav
        className="fixed left-0 right-0 z-[99] flex items-center justify-between px-8 md:px-16 py-4 backdrop-blur-md"
        style={{ top: "3px" }}
        animate={{
          backgroundColor: scrolled ? "rgba(250,250,247,0.9)" : "rgba(250,250,247,0.18)",
          boxShadow: scrolled ? "0 1px 0 rgba(17,17,17,0.1)" : "0 0px 0 rgba(0,0,0,0)",
        }}
        transition={{ duration: 0.25 }}
      >
        {/* Logo with magnetic pull */}
        <Magnetic strength={0.28}>
          <motion.a
            href="../Home/#cover"
            className="flex min-h-11 items-center gap-3 p-0 focus-visible:outline-2 focus-visible:outline-offset-4"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            transition={{ duration: 0.18 }}
          >
            <motion.div
              className="w-9 h-9 flex items-center justify-center flex-shrink-0"
              style={{ boxShadow: "0 4px 14px rgba(212,43,43,0.38)", borderRadius: "7px", overflow: "hidden" }}
              whileHover={{ rotate: 90 }}
              transition={{ type: "spring", stiffness: 320, damping: 18 }}
            >
              <img
                src={`${import.meta.env.BASE_URL}favicon.svg`}
                alt=""
                className="w-full h-full block"
              />
            </motion.div>
            <span
              style={{
                fontFamily: "var(--font-body)",
                fontWeight: 700,
                fontSize: "13px",
                letterSpacing: "0.18em",
                color: "#111111",
                textTransform: "uppercase",
              }}
            >
              <span aria-hidden="true">← </span>Back to Home
            </span>
          </motion.a>
        </Magnetic>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-6 xl:gap-10">
          {activeSection && (
            <span
              className="hidden lg:inline-flex items-center gap-2 tabular-nums px-2.5 py-1"
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "10px",
                letterSpacing: "0.2em",
                color: "#D42B2B",
                border: "1px solid rgba(212,43,43,0.3)",
              }}
            >
              0{Math.max(1, navLinks.findIndex((l) => l.href.slice(1) === activeSection) + 1)} / 06
            </span>
          )}
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.slice(1);
            const isHovered = hoveredLink === link.href;
            const highlighted = isActive || isHovered;
            return (
              <button
                key={link.href}
                onClick={() => handleNav(link.href)}
                onMouseEnter={() => setHoveredLink(link.href)}
                onMouseLeave={() => setHoveredLink(null)}
                className="relative p-0 pb-1"
                style={{
                  border: "none",
                  background: "none",
                  outline: "none",
                  fontFamily: "var(--font-body)",
                  fontSize: "12px",
                  fontWeight: 600,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: highlighted ? "#D42B2B" : "#111111",
                  transition: "color 0.2s ease",
                }}
              >
                {link.label}
                {highlighted && (
                  <motion.div
                    layoutId="navActiveUnderline"
                    className="absolute bottom-0 left-0 right-0 h-[2px]"
                    style={{ backgroundColor: "#D42B2B" }}
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          className="lg:hidden flex flex-col justify-center gap-[6px] p-2"
          style={{ border: "none", background: "none", width: 44, height: 44 }}
        >
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              style={{
                display: "block",
                height: "2px",
                backgroundColor: "#111111",
                width: "22px",
                transformOrigin: "center",
              }}
              animate={
                menuOpen
                  ? i === 0
                    ? { rotate: 45, y: 8 }
                    : i === 2
                    ? { rotate: -45, y: -8 }
                    : { opacity: 0, scaleX: 0 }
                  : { rotate: 0, y: 0, opacity: 1, scaleX: 1 }
              }
              transition={{ duration: 0.22 }}
            />
          ))}
        </button>
      </motion.nav>

      {/* Full-width black bottom border line */}
      <div
        className="fixed left-0 right-0 z-[97]"
        style={{ top: "71px", height: "2px", backgroundColor: "#111111" }}
      />

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-[98] flex flex-col items-center overflow-y-auto pt-24 pb-6"
            style={{ backgroundColor: "#FAFAF7" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {/* Suprematist bg shapes */}
            <div className="absolute top-16 right-16 w-28 h-6 opacity-20" style={{ backgroundColor: "#D42B2B" }} />
            <div className="absolute bottom-32 left-12 w-12 h-12 rounded-full opacity-15" style={{ backgroundColor: "#1B4FD8" }} />
            <div className="absolute top-1/3 left-8 w-6 h-32 opacity-10" style={{ backgroundColor: "#F0C225" }} />

            <div className="relative my-auto flex flex-col items-center gap-3">
              {navLinks.map((link, i) => (
                <MobileNavLink
                  key={link.href}
                  link={link}
                  index={i}
                  onClick={() => handleNav(link.href)}
                />
              ))}
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function MobileNavLink({
  link,
  index,
  onClick,
}: {
  link: { label: string; href: string };
  index: number;
  onClick: () => void;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="p-2 px-6"
      style={{
        border: "none",
        background: "none",
        outline: "none",
        fontFamily: "var(--font-display)",
        fontSize: "clamp(36px, 8vw, 52px)",
        letterSpacing: "0.04em",
        color: hovered ? "#D42B2B" : "#111111",
        transition: "color 0.18s ease",
      }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ delay: index * 0.06, duration: 0.3 }}
    >
      {link.label}
    </motion.button>
  );
}
