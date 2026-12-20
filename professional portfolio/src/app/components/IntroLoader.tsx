import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useMotionValue, useReducedMotion } from "motion/react";

const SESSION_KEY = "lochan_intro_seen";

function rememberIntro() {
  try { sessionStorage.setItem(SESSION_KEY, "1"); } catch {}
}

export function IntroLoader({ onFinished }: { onFinished: () => void }) {
  const prefersReduced = useReducedMotion();
  const [showIntro] = useState(() => {
    if (typeof window === "undefined") return false;
    try { return !prefersReduced && !sessionStorage.getItem(SESSION_KEY); }
    catch { return !prefersReduced; }
  });
  const [visible, setVisible] = useState(showIntro);
  const progress = useMotionValue(0);
  const counter = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!showIntro) onFinished();
  }, [showIntro, onFinished]);

  useEffect(() => {
    if (!visible) return;
    if (prefersReduced) {
      rememberIntro();
      setVisible(false);
      return;
    }

    const duration = 950;
    const start = performance.now();
    let rafId = 0;
    let closeTimer = 0;

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      progress.set(eased);
      const label = String(Math.round(eased * 100)).padStart(2, "0") + "%";
      if (counter.current && counter.current.textContent !== label) counter.current.textContent = label;
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        closeTimer = window.setTimeout(() => {
          rememberIntro();
          setVisible(false);
        }, 200);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(closeTimer);
    };
  }, [visible, prefersReduced, progress]);

  const dismiss = () => {
    rememberIntro();
    setVisible(false);
  };

  return (
    <AnimatePresence onExitComplete={onFinished}>
      {visible && (
        <motion.div
          role="dialog"
          aria-label="Loading portfolio"
          onClick={dismiss}
          className="fixed inset-0 z-[150] flex items-center justify-center overflow-hidden"
          style={{ backgroundColor: "#0A0A08" }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* Decorative Suprematist wipe beams */}
          <motion.div
            className="absolute top-0 left-0 right-0 h-1"
            style={{ backgroundColor: "#D42B2B", transformOrigin: "left", scaleX: progress }}
          />
          <motion.div
            className="absolute bottom-14 right-12 w-24 h-24 rounded-full opacity-20"
            style={{ backgroundColor: "#1B4FD8" }}
            initial={{ scale: 0, x: 40 }}
            animate={{ scale: 1, x: 0 }}
            transition={{ duration: 0.65, ease: [0.32, 0.72, 0, 1] }}
          />
          <motion.div
            className="absolute top-20 left-12 w-32 h-3 opacity-35"
            style={{ backgroundColor: "#F0C225" }}
            initial={{ scaleX: 0, originX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.32, 0.72, 0, 1] }}
          />

          {/* Center geometric monogram reveal */}
          <div className="relative flex flex-col items-center gap-6">
            <div className="relative w-24 h-24 flex items-center justify-center">
              <motion.div
                className="absolute inset-0"
                style={{ border: "2px solid rgba(255,255,255,0.16)" }}
                initial={{ rotate: -45, scale: 0.4, opacity: 0 }}
                animate={{ rotate: 0, scale: 1, opacity: 1 }}
                transition={{ duration: 0.55, ease: [0.32, 0.72, 0, 1] }}
              />
              <motion.div
                className="absolute inset-2"
                style={{ backgroundColor: "#D42B2B" }}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.12, duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
              />
              <motion.span
                className="relative z-10"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "52px",
                  color: "#FFFFFF",
                  lineHeight: 1,
                }}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
              >
                L
              </motion.span>
            </div>

            <div className="flex flex-col items-center gap-2">
              <motion.p
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "11px",
                  letterSpacing: "0.32em",
                  color: "rgba(255,255,255,0.7)",
                  textTransform: "uppercase",
                }}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.22, duration: 0.45 }}
              >
                Lochan Sri Sai
              </motion.p>
              <span
                ref={counter}
                className="tabular-nums"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "34px",
                  color: "#F0C225",
                  letterSpacing: "0.08em",
                  lineHeight: 1,
                }}
              >
                00%
              </span>
            </div>
          </div>

          <button
            type="button"
            autoFocus
            onClick={dismiss}
            className="absolute bottom-6 left-1/2 -translate-x-1/2 min-h-11"
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "9px",
              letterSpacing: "0.28em",
              color: "rgba(255,255,255,0.78)",
              textTransform: "uppercase",
            }}
          >
            Skip intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

