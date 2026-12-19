import { useId } from "react";
import { motion, useTransform, type MotionValue } from "motion/react";

const ease = [0.32, 0.72, 0, 1] as const;
const signal = "M36 224H91L116 196L143 245L175 130L208 296L240 168L266 224H304L322 203L340 238L359 224H443";

export function SignalGraphic({
  ready,
  reduced,
  pointerX,
  pointerY,
}: {
  ready: boolean;
  reduced: boolean;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
}) {
  const x = useTransform(pointerX, [-1, 1], [-10, 10]);
  const y = useTransform(pointerY, [-1, 1], [-7, 7]);
  const showSignal = ready || reduced;
  const logoClip = useId();

  return (
    <div
      className="pointer-events-none relative mx-auto mb-10 w-[min(82%,320px)] lg:absolute lg:right-[4%] lg:top-1/2 lg:mb-0 lg:w-[42%] lg:max-w-[640px] lg:-translate-y-1/2"
    >
      <motion.svg
        viewBox="0 0 480 400"
        role="img"
        aria-label="Lochan’s pixel-art logo inside a signal graph"
        className="block w-full"
        style={reduced ? undefined : { x, y }}
      >
        <defs>
          <pattern id="signal-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M20 0H0V20" fill="none" stroke="#1B4FD8" strokeOpacity=".17" />
          </pattern>
          <clipPath id={logoClip}>
            <circle cx="240" cy="224" r="94" />
          </clipPath>
        </defs>
        <rect x="36" y="44" width="408" height="312" fill="url(#signal-grid)" />
        <path d="M36 44H444V356H36Z" fill="none" stroke="#111111" strokeOpacity=".24" />
        <path d="M36 224H444M240 44V356" stroke="#1B4FD8" strokeOpacity=".48" strokeDasharray="4 5" />
        <circle cx="240" cy="224" r="98" fill="none" stroke="#1B4FD8" strokeOpacity=".3" />
        <circle cx="240" cy="224" r="124" fill="none" stroke="#1B4FD8" strokeOpacity=".18" strokeDasharray="2 7" />
        <path d="M20 76V28H68M412 28H460V76M460 324V372H412M68 372H20V324" fill="none" stroke="#111111" strokeWidth="2" />
        <path d="M36 99H86M394 322H444" stroke="#1B4FD8" strokeWidth="4" />
        <rect x="369" y="60" width="58" height="9" fill="#F0C225" />
        <path d={signal} fill="none" stroke="#D42B2B" strokeOpacity=".19" strokeWidth="3" />
        <motion.path
          d={signal}
          fill="none"
          stroke="#D42B2B"
          strokeWidth="3.5"
          strokeLinejoin="round"
          initial={reduced ? false : { pathLength: 0 }}
          animate={{ pathLength: Number(showSignal) }}
          transition={{ duration: reduced ? 0 : 1.15, ease }}
        />
        <motion.circle
          cx="443"
          cy="224"
          r="5"
          fill="#D42B2B"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: Number(showSignal) }}
          transition={{ delay: showSignal && !reduced ? 1 : 0, duration: reduced ? 0 : 0.2 }}
        />
        <circle cx="240" cy="228" r="98" fill="#111111" opacity=".1" />
        <circle cx="240" cy="224" r="98" fill="#FAFAF7" stroke="#1B4FD8" strokeOpacity=".6" />
        <image
          href={`${import.meta.env.BASE_URL}lochan-profile.png`}
          x="142"
          y="126"
          width="196"
          height="196"
          clipPath={`url(#${logoClip})`}
          style={{ filter: "contrast(1.06) saturate(1.08)" }}
        />
      </motion.svg>
    </div>
  );
}
