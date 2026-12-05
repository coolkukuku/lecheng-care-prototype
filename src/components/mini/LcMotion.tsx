import type { CSSProperties, PointerEvent, ReactNode } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";

export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export const staggerVariants = (delayChildren: number, staggerChildren = 0.09): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren, delayChildren } },
});

export const riseVariants: Variants = {
  hidden: { opacity: 0, y: 28, scale: 0.96, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: { duration: 0.9, ease: EASE_OUT_EXPO },
  },
};

const letterVariants: Variants = {
  hidden: { y: "110%" },
  visible: (i: number) => ({
    y: "0%",
    transition: { duration: 0.85, ease: EASE_OUT_EXPO, delay: 0.08 + i * 0.035 },
  }),
};

const PLUS_PATH =
  "M9.5 1.5a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v8h8a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-8v8a1 1 0 0 1-1 1h-3a1 1 0 0 1-1-1v-8h-8a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1h8z";

export function AnimatedWordmark({
  text,
  sizeClass,
  plusClass,
}: {
  text: string;
  sizeClass: string;
  plusClass: string;
}) {
  return (
    <>
      <p className="sr-only">{text}+</p>
      <p aria-hidden="true" className={`lc-wordmark inline-flex items-start justify-center leading-none ${sizeClass}`}>
        <span className="inline-flex overflow-hidden pb-[0.08em]">
          {text.split("").map((char, i) => (
            <motion.span
              key={i}
              custom={i}
              variants={letterVariants}
              initial="hidden"
              animate="visible"
              className="inline-block whitespace-pre"
            >
              {char}
            </motion.span>
          ))}
        </span>
        <motion.svg
          viewBox="0 0 24 24"
          className={`ml-0.5 mt-0.5 ${plusClass}`}
          fill="currentColor"
          initial={{ opacity: 0, scale: 0.2, rotate: -90 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.5 }}
        >
          <path d={PLUS_PATH} />
        </motion.svg>
      </p>
    </>
  );
}

export function SpacedTitle({ children, className, delay = 0.35 }: { children: ReactNode; className: string; delay?: number }) {
  return (
    <motion.h1
      className={className}
      initial={{ opacity: 0, letterSpacing: "0.5em" }}
      animate={{ opacity: 1, letterSpacing: "0.18em" }}
      transition={{ duration: 1.2, ease: EASE_OUT_EXPO, delay }}
    >
      {children}
    </motion.h1>
  );
}

/** Card surface with pointer-tracked 3D tilt, cursor glare and a one-time entrance sheen. */
export function TiltSurface({
  label,
  background,
  className,
  children,
  sheenDelay,
  maxTilt = 5,
}: {
  label: string;
  background: string;
  className: string;
  children: ReactNode;
  sheenDelay: number;
  maxTilt?: number;
}) {
  const reduceMotion = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const spring = { stiffness: 220, damping: 22, mass: 0.6 };
  const rotateX = useSpring(useTransform(py, [0, 1], [maxTilt, -maxTilt]), spring);
  const rotateY = useSpring(useTransform(px, [0, 1], [-maxTilt, maxTilt]), spring);
  const glareX = useTransform(px, [0, 1], ["0%", "100%"]);
  const glareY = useTransform(py, [0, 1], ["0%", "100%"]);
  const glare = useMotionTemplate`radial-gradient(260px circle at ${glareX} ${glareY}, rgba(255,255,255,0.28), transparent 60%)`;
  const glareOpacity = useSpring(0, { stiffness: 200, damping: 26 });

  function handleMove(event: PointerEvent<HTMLElement>) {
    if (reduceMotion || event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    px.set((event.clientX - rect.left) / rect.width);
    py.set((event.clientY - rect.top) / rect.height);
    glareOpacity.set(1);
  }

  function handleLeave() {
    px.set(0.5);
    py.set(0.5);
    glareOpacity.set(0);
  }

  const surfaceStyle: CSSProperties = { perspective: 900 };

  return (
    <motion.div variants={riseVariants} style={surfaceStyle}>
      <motion.article
        aria-label={label}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        style={{ background, rotateX, rotateY, transformStyle: "preserve-3d" }}
        className={`lc-card relative overflow-hidden ${className}`}
      >
        {children}
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ background: glare, opacity: glareOpacity }}
        />
        <motion.span
          aria-hidden="true"
          className="lc-sheen pointer-events-none absolute inset-y-0 -left-1/2 w-1/2"
          initial={{ x: "0%" }}
          animate={{ x: "400%" }}
          transition={{ duration: 1.4, ease: [0.4, 0, 0.2, 1], delay: sheenDelay }}
        />
      </motion.article>
    </motion.div>
  );
}

export function AnimatedMeter({ ratio, delay, tone = "dark" }: { ratio: number; delay: number; tone?: "dark" | "light" }) {
  return (
    <div className={`mt-1.5 h-1 overflow-hidden rounded-full ${tone === "light" ? "bg-[var(--lc-border)]" : "bg-white/25"}`} aria-hidden="true">
      <motion.div
        className={`h-full rounded-full ${tone === "light" ? "bg-primary" : "bg-white"}`}
        initial={{ width: "0%" }}
        animate={{ width: `${Math.round(ratio * 100)}%` }}
        transition={{ duration: 1.1, ease: EASE_OUT_EXPO, delay }}
      />
    </div>
  );
}
