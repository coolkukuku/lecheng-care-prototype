import type { PointerEvent, ReactNode } from "react";
import {
  MotionConfig,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";
import { usePrototype } from "@/context/prototype-context";

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;
const WORDMARK = "Le Care";

const pageVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.55 } },
};

const cardVariants: Variants = {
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

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--lc-accent)] focus-visible:ring-offset-2";

export function PortalHomeScreen() {
  const { switchTab } = usePrototype();

  return (
    <main className="lc-home relative h-full overflow-y-auto no-scrollbar">
      <MotionConfig reducedMotion="user">
        <motion.div
          variants={pageVariants}
          initial="hidden"
          animate="visible"
          className="flex min-h-full flex-col px-6 pb-8 pt-[88px]"
        >
          <Wordmark />

          <div className="mt-[96px] grid grid-cols-2 gap-4">
            <TiltCard
              gradient="var(--lc-grad-sky)"
              onClick={() => switchTab("home")}
              className="aspect-square flex-col items-center justify-center px-3 text-center"
              sheenDelay={1.15}
            >
              <span aria-hidden="true" className="lc-orb absolute -right-10 -top-10 size-32 rounded-full bg-white/15" />
              <span className="relative">
                <span className="lc-display block text-[10px] font-normal tracking-[0.22em] text-white/75">ABOUT LECHENG</span>
                <span className="mt-2 block text-[19px] font-medium tracking-[0.12em]">了解乐城</span>
              </span>
              <span className="absolute inset-x-3 bottom-4 text-[9.5px] font-light tracking-wide text-white/65">
                博鳌乐城国际医疗旅游先行区
              </span>
            </TiltCard>

            <TiltCard
              gradient="var(--lc-grad-indigo)"
              onClick={() => switchTab("records")}
              className="aspect-square flex-col items-center justify-center px-3 text-center"
              sheenDelay={1.25}
            >
              <span aria-hidden="true" className="lc-orb lc-orb-slow absolute -right-10 -top-10 size-32 rounded-full bg-white/15" />
              <span className="relative">
                <span className="lc-display block text-[10px] font-normal tracking-[0.22em] text-white/75">MEDICAL RECORDS</span>
                <span className="mt-2 block text-[19px] font-medium tracking-[0.12em]">病历档案</span>
              </span>
              <span className="absolute inset-x-3 bottom-4 text-[9.5px] font-light tracking-wide text-white/65">
                安全加密 · 随时查看
              </span>
            </TiltCard>
          </div>

          <TiltCard
            gradient="var(--lc-grad-mint)"
            onClick={() => switchTab("companion")}
            className="mt-4 h-[148px] items-center gap-5 px-7 text-left"
            sheenDelay={1.35}
            maxTilt={4}
          >
            <span aria-hidden="true" className="lc-orb absolute -top-12 right-10 size-36 rounded-full bg-white/15" />
            <CompanionIcon />
            <span className="relative flex-1">
              <span className="lc-display block text-[10px] font-normal tracking-[0.22em] text-white/75">CONSULT &amp; ESCORT</span>
              <span className="mt-2 block text-[21px] font-medium tracking-[0.12em]">咨询陪诊</span>
            </span>
            <svg
              aria-hidden="true"
              className="lc-arrow relative shrink-0"
              width="22"
              height="22"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
              viewBox="0 0 24 24"
            >
              <path d="M4 12h16M14 6l6 6-6 6" />
            </svg>
          </TiltCard>
        </motion.div>
      </MotionConfig>
    </main>
  );
}

function Wordmark() {
  return (
    <header className="text-center">
      <p className="sr-only">Le Care+</p>
      <p aria-hidden="true" className="lc-wordmark inline-flex items-start justify-center text-[54px] leading-none">
        <span className="inline-flex overflow-hidden pb-[0.08em]">
          {WORDMARK.split("").map((char, i) => (
            <motion.span key={i} custom={i} variants={letterVariants} className="inline-block whitespace-pre">
              {char}
            </motion.span>
          ))}
        </span>
        <motion.svg
          viewBox="0 0 24 24"
          className="ml-0.5 mt-0.5 size-[22px]"
          fill="currentColor"
          initial={{ opacity: 0, scale: 0.2, rotate: -90 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.5 }}
        >
          <path d="M9.5 1.5a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v8h8a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-8v8a1 1 0 0 1-1 1h-3a1 1 0 0 1-1-1v-8h-8a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1h8z" />
        </motion.svg>
      </p>
      <motion.h1
        className="mt-3 text-[24px] font-bold text-[var(--lc-text)]"
        initial={{ opacity: 0, letterSpacing: "0.5em" }}
        animate={{ opacity: 1, letterSpacing: "0.18em" }}
        transition={{ duration: 1.2, ease: EASE_OUT_EXPO, delay: 0.35 }}
      >
        乐城陪诊
      </motion.h1>
    </header>
  );
}

function TiltCard({
  gradient,
  onClick,
  className,
  children,
  sheenDelay,
  maxTilt = 8,
}: {
  gradient: string;
  onClick: () => void;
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
  const glare = useMotionTemplate`radial-gradient(220px circle at ${glareX} ${glareY}, rgba(255,255,255,0.32), transparent 60%)`;
  const glareOpacity = useSpring(0, { stiffness: 200, damping: 26 });

  function handleMove(event: PointerEvent<HTMLButtonElement>) {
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

  return (
    <motion.div variants={cardVariants} style={{ perspective: 800 }}>
      <motion.button
        type="button"
        onClick={onClick}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        whileTap={{ scale: 0.97 }}
        style={{ background: gradient, rotateX, rotateY, transformStyle: "preserve-3d" }}
        className={`lc-card group relative flex w-full overflow-hidden rounded-[24px] ${className} ${focusRing}`}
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
      </motion.button>
    </motion.div>
  );
}

function CompanionIcon() {
  return (
    <svg
      aria-hidden="true"
      className="relative shrink-0"
      width="40"
      height="40"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 40 40"
    >
      <motion.path
        d="M20 21s-6.5-3.8-6.5-8.4a3.5 3.5 0 0 1 6.5-1.9 3.5 3.5 0 0 1 6.5 1.9C26.5 17.2 20 21 20 21z"
        className="lc-heartbeat"
      />
      <path d="M20 12.6v4M18 14.6h4" />
      <path d="M4 27h5l6 2h7a2 2 0 0 1 0 4h-6" />
      <path d="M22 33l9-4a2 2 0 0 1 2 3.6L22 37H10l-6-2" />
    </svg>
  );
}
