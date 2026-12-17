import { useEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import type { Theme } from "../lib/theme";

interface PullCordProps {
  theme: Theme;
  started: boolean;
  onToggle: (origin?: { x: number; y: number }) => void;
}

function playPullClick(isTurningDark: boolean) {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(isTurningDark ? 520 : 680, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(isTurningDark ? 220 : 340, ctx.currentTime + 0.045);
    gain.gain.setValueAtTime(0.06, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.055);
    osc.onended = () => {
      ctx.close().catch(() => {});
    };
  } catch {
    /* audio optional */
  }
}

const DESKTOP_CORD_LENGTH = 64;
const MOBILE_CORD_LENGTH = 42;
const PULL_THRESHOLD = 26;

export default function PullCord({ theme, started, onToggle }: PullCordProps) {
  const isDark = theme === "dark";
  const beadRef = useRef<HTMLButtonElement>(null);
  const draggingRef = useRef(false);
  const firedDuringDragRef = useRef(false);
  const [hovered, setHovered] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [baseLength, setBaseLength] = useState(() =>
    typeof window !== "undefined" && window.innerWidth < 640 ? MOBILE_CORD_LENGTH : DESKTOP_CORD_LENGTH
  );

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 240);
  });

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 640px)");
    const update = () => setBaseLength(mq.matches ? DESKTOP_CORD_LENGTH : MOBILE_CORD_LENGTH);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const pullY = useMotionValue(0);
  const sway = useMotionValue(0);
  const cordHeight = useTransform(pullY, (v) => Math.max(20, baseLength + v));
  const haloOpacity = useTransform(pullY, [0, 44], [0.7, 1]);
  const haloScale = useTransform(pullY, [0, 44], [1, 1.18]);

  const getBeadOrigin = () => {
    const rect = beadRef.current?.getBoundingClientRect();
    if (!rect) return undefined;
    return {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    };
  };

  const triggerToggle = () => {
    playPullClick(!isDark);
    onToggle(getBeadOrigin());
  };

  const handleClick = () => {
    if (draggingRef.current) return;
    triggerToggle();
    animate(pullY, [0, 30, -5, 2, 0], {
      duration: 0.5,
      times: [0, 0.34, 0.68, 0.86, 1],
      ease: "easeOut",
    });
    animate(sway, [0, 3.2, -2.4, 1.1, 0], {
      duration: 0.72,
      ease: "easeOut",
    });
  };

  return (
    <motion.div
      initial={{ y: -90, opacity: 0 }}
      animate={{ y: started ? (hidden ? -105 : 0) : -90, opacity: started ? (hidden ? 0 : 1) : 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: started && !hidden ? 0.1 : 0 }}
      className="fixed top-0 right-3.5 sm:right-8 lg:right-12 z-[105] flex flex-col items-center select-none pointer-events-none"
    >
      {/* Overhead lamp atmosphere cone (illuminated in dark mode, subtle glint in light mode) */}
      <motion.div
        aria-hidden
        style={{ opacity: haloOpacity, scale: haloScale }}
        className="pointer-events-none absolute -top-6 left-1/2 -translate-x-1/2 origin-top"
      >
        <div
          className={`h-52 w-56 rounded-full blur-3xl transition-all duration-700 ${
            isDark
              ? "bg-[radial-gradient(circle_at_50%_18%,rgba(255,244,214,0.22),rgba(96,165,250,0.14)_45%,transparent_72%)]"
              : "bg-[radial-gradient(circle_at_50%_18%,rgba(37,99,235,0.08),transparent_65%)]"
          }`}
        />
        {isDark && (
          <div
            className="mx-auto -mt-44 h-44 w-36 opacity-55 transition-opacity duration-500"
            style={{
              background:
                "conic-gradient(from 180deg at 50% 0%, transparent 150deg, rgba(255, 248, 225, 0.14) 172deg, rgba(147, 197, 253, 0.12) 188deg, transparent 210deg)",
              filter: "blur(10px)",
            }}
          />
        )}
      </motion.div>

      {/* Ceiling grommet anchor */}
      <div
        className={`relative z-10 h-2 w-5 rounded-b-full border-x border-b transition-colors duration-300 ${
          isDark
            ? "border-white/25 bg-gradient-to-b from-slate-600 to-slate-800 shadow-[0_2px_12px_rgba(255,248,225,0.25)]"
            : "border-slate-300 bg-gradient-to-b from-slate-700 to-slate-900 shadow-xs"
        }`}
      />

      {/* Cord + draggable bead wrapper with gentle pendulum sway */}
      <motion.div
        style={{ rotate: sway, transformOrigin: "top center" }}
        className="relative z-10 flex flex-col items-center pointer-events-auto"
      >
        {/* Dynamic stretching beaded pull chain */}
        <motion.div
          style={{
            height: cordHeight,
            backgroundImage: isDark
              ? "repeating-linear-gradient(to bottom, rgba(255,255,255,0.95) 0px, rgba(226,232,240,0.9) 3px, rgba(148,163,184,0.35) 3.5px, rgba(148,163,184,0.35) 5.5px)"
              : "repeating-linear-gradient(to bottom, #334155 0px, #1e293b 3px, rgba(148,163,184,0.45) 3.5px, rgba(148,163,184,0.45) 5.5px)",
          }}
          className={`w-[2.5px] rounded-full transition-shadow duration-300 ${
            isDark ? "shadow-[0_0_10px_rgba(255,248,225,0.38)]" : "shadow-[0_1px_2px_rgba(15,23,42,0.18)]"
          }`}
        />

        {/* Metallic collar + draggable spherical pull bead */}
        <motion.button
          ref={beadRef}
          type="button"
          role="switch"
          aria-checked={isDark}
          aria-label={isDark ? "Pull cord to switch to light mode" : "Pull cord to switch to dark mode"}
          title={isDark ? "Pull cord · Switch to light mode" : "Pull cord · Switch to dark mode"}
          style={{ y: pullY }}
          drag="y"
          dragConstraints={{ top: 0, bottom: 54 }}
          dragElastic={0.22}
          dragSnapToOrigin
          dragTransition={{ bounceStiffness: 420, bounceDamping: 18 }}
          onDragStart={() => {
            draggingRef.current = true;
            firedDuringDragRef.current = false;
          }}
          onDrag={(_e, info) => {
            if (!firedDuringDragRef.current && info.offset.y >= PULL_THRESHOLD) {
              firedDuringDragRef.current = true;
              triggerToggle();
            }
          }}
          onDragEnd={(_e, info) => {
            if (!firedDuringDragRef.current && info.offset.y >= 20) {
              triggerToggle();
            }
            animate(sway, [0, -2.5, 1.6, -0.7, 0], {
              duration: 0.65,
              ease: "easeOut",
            });
            setTimeout(() => {
              draggingRef.current = false;
              firedDuringDragRef.current = false;
            }, 60);
          }}
          onClick={handleClick}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocus={() => setHovered(true)}
          onBlur={() => setHovered(false)}
          whileHover={{ scale: 1.09 }}
          whileTap={{ scale: 0.95 }}
          className="group relative -mt-0.5 flex flex-col items-center touch-none cursor-grab active:cursor-grabbing focus:outline-none focus-visible:ring-2 focus-visible:ring-royal focus-visible:ring-offset-2 rounded-full"
        >
          {/* Small cord ferrule */}
          <span
            className={`h-1.5 w-2.5 rounded-t-sm transition-colors duration-300 ${
              isDark ? "bg-amber-100/90" : "bg-slate-700"
            }`}
          />
          {/* 3D Spherical Bead */}
          <span
            className="block h-6 w-6 sm:h-7 sm:w-7 rounded-full transition-shadow duration-300"
            style={
              isDark
                ? {
                    background:
                      "radial-gradient(circle at 34% 28%, #ffffff 0%, #fef3c7 34%, #e2e8f0 68%, #94a3b8 100%)",
                    boxShadow:
                      "0 6px 20px rgba(0, 0, 0, 0.6), 0 0 22px rgba(254, 243, 199, 0.55), 0 0 42px rgba(96, 165, 250, 0.28), inset 0 -2px 4px rgba(15, 23, 42, 0.25)",
                  }
                : {
                    background:
                      "radial-gradient(circle at 34% 28%, #64748b 0%, #1e293b 48%, #090d16 100%)",
                    boxShadow:
                      "0 8px 18px rgba(12, 18, 34, 0.28), inset 0 1px 2px rgba(255, 255, 255, 0.35)",
                  }
            }
          />

          {/* Subtle hover/focus label */}
          <span
            className={`pointer-events-none absolute right-9 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider shadow-md backdrop-blur-md transition-all duration-200 ${
              hovered ? "opacity-100 translate-x-0" : "opacity-0 translate-x-1"
            } ${
              isDark
                ? "border-white/15 bg-slate-900/90 text-amber-100"
                : "border-line bg-white/95 text-ink"
            }`}
          >
            {isDark ? "Lights on" : "Lights off"}
          </span>
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
