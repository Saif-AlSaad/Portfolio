import { useRef, useState } from "react";
import { animate, motion, useMotionValue, useTransform } from "framer-motion";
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

const BASE_CORD_LENGTH = 62;
const PULL_THRESHOLD = 28;

export default function PullCord({ theme, started, onToggle }: PullCordProps) {
  const isDark = theme === "dark";
  const beadRef = useRef<HTMLButtonElement>(null);
  const draggingRef = useRef(false);
  const firedDuringDragRef = useRef(false);
  const [hovered, setHovered] = useState(false);

  const pullY = useMotionValue(0);
  const cordHeight = useTransform(pullY, (v) => Math.max(24, BASE_CORD_LENGTH + v));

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
      duration: 0.48,
      times: [0, 0.35, 0.68, 0.86, 1],
      ease: "easeOut",
    });
  };

  return (
    <motion.div
      initial={{ y: -90, opacity: 0 }}
      animate={{ y: started ? 0 : -90, opacity: started ? 1 : 0 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
      className="fixed top-0 right-4 sm:right-8 lg:right-12 z-[105] flex flex-col items-center select-none pointer-events-none"
    >
      {/* Ceiling grommet anchor */}
      <div
        className={`h-1.5 w-4 rounded-b-full border-x border-b transition-colors duration-300 ${
          isDark
            ? "border-white/20 bg-slate-700 shadow-[0_2px_8px_rgba(255,255,255,0.15)]"
            : "border-slate-300 bg-slate-800 shadow-xs"
        }`}
      />

      {/* Cord + draggable bead wrapper */}
      <div className="relative flex flex-col items-center pointer-events-auto">
        {/* Dynamic stretching cord */}
        <motion.div
          style={{ height: cordHeight }}
          className={`w-[2px] rounded-full transition-colors duration-300 ${
            isDark
              ? "bg-gradient-to-b from-slate-500 via-slate-300 to-white/95 shadow-[0_0_8px_rgba(255,255,255,0.3)]"
              : "bg-gradient-to-b from-slate-400 via-slate-600 to-slate-800"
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
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.96 }}
          className="group relative -mt-0.5 flex flex-col items-center cursor-grab active:cursor-grabbing focus:outline-none focus-visible:ring-2 focus-visible:ring-royal focus-visible:ring-offset-2 rounded-full"
        >
          {/* Small cord ferrule */}
          <span
            className={`h-1.5 w-2 rounded-t-sm transition-colors duration-300 ${
              isDark ? "bg-slate-300" : "bg-slate-700"
            }`}
          />
          {/* 3D Spherical Bead */}
          <span
            className="block h-6 w-6 sm:h-7 sm:w-7 rounded-full transition-shadow duration-300"
            style={
              isDark
                ? {
                    background:
                      "radial-gradient(circle at 34% 28%, #ffffff 0%, #e2e8f0 52%, #94a3b8 100%)",
                    boxShadow:
                      "0 6px 18px rgba(0, 0, 0, 0.55), 0 0 18px rgba(255, 255, 255, 0.45), inset 0 -2px 4px rgba(15, 23, 42, 0.25)",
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
                ? "border-white/15 bg-slate-900/90 text-slate-200"
                : "border-line bg-white/95 text-ink"
            }`}
          >
            {isDark ? "Lights on" : "Lights off"}
          </span>
        </motion.button>
      </div>
    </motion.div>
  );
}
