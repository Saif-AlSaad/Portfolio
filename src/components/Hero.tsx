import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, CheckCircle2, Download, FileText, Terminal } from "lucide-react";
import { profile, about, trustedBy } from "../data/portfolio";
import { Counter, EASE } from "./typography";
import Marquee from "./Marquee";
import Magnetic from "./Magnetic";
import { scrollTo } from "../lib/lenis";
import HeroCard from "./HeroCard";

const HERO_PHRASES = [
  "builds software that ships.",
  "tests edge cases early.",
  "automates quality gates.",
];

export default function Hero({ started, onOpenResume }: { started: boolean; onOpenResume: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yCard = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const [phraseIndex, setPhraseIndex] = useState(0);

  useEffect(() => {
    if (!started) return;
    const id = setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % HERO_PHRASES.length);
    }, 3200);
    return () => clearInterval(id);
  }, [started]);

  return (
    <section ref={ref} className="relative overflow-hidden">
      {/* backdrop */}
      <div className="bg-grid-faint absolute inset-0" />
      <div className="drift pointer-events-none absolute -top-24 left-[8%] h-[420px] w-[420px] rounded-full bg-royal/10 dark:bg-royal/20 blur-[110px]" />
      <div className="drift-2 pointer-events-none absolute right-[-6%] top-[22%] h-[380px] w-[380px] rounded-full bg-indigo-400/10 dark:bg-indigo-500/15 blur-[110px]" />
      <div className="drift pointer-events-none absolute bottom-[10%] left-[38%] h-[300px] w-[300px] rounded-full bg-sky-300/15 dark:bg-cyan-400/10 blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-[1200px] px-6 pt-36 md:px-10 md:pt-44">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          {/* copy */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={started ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, ease: EASE, delay: 0.2 }}
              className="flex flex-wrap items-center gap-2.5"
            >
              <div className="inline-flex items-center gap-2.5 rounded-full border border-mint/25 bg-mint/[0.08] px-4 py-2">
                <span className="relative flex h-2 w-2">
                  <span className="absolute h-full w-full animate-ping rounded-full bg-mint opacity-60" />
                  <span className="relative h-2 w-2 rounded-full bg-mint" />
                </span>
                <span className="text-[13px] font-medium text-mint">{profile.availability}</span>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-royal/20 bg-royal/[0.07] px-3.5 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-royal">
                QA + Builder
              </span>
            </motion.div>

            <h1 className="mt-7 font-display text-[clamp(2.75rem,6vw,4.9rem)] font-extrabold leading-[1.05] tracking-[-0.03em]">
              <span className="block overflow-hidden pb-[0.1em] -mb-[0.1em]">
                <motion.span
                  className="block"
                  initial={{ y: "110%" }}
                  animate={started ? { y: 0 } : {}}
                  transition={{ duration: 1, ease: EASE, delay: 0.3 }}
                >
                  {profile.name}
                </motion.span>
              </span>
              <span className="relative block overflow-hidden pb-[0.14em] -mb-[0.14em]">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={HERO_PHRASES[phraseIndex]}
                    className="text-gradient block"
                    initial={{ y: "105%", opacity: 0 }}
                    animate={started ? { y: 0, opacity: 1 } : {}}
                    exit={{ y: "-105%", opacity: 0 }}
                    transition={{ duration: 0.65, ease: EASE }}
                  >
                    {HERO_PHRASES[phraseIndex]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={started ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, ease: EASE, delay: 0.65 }}
              className="mt-6 max-w-xl text-lg leading-relaxed text-smoke"
            >
              {profile.tagline}
            </motion.p>

            {/* QA + Builder live telemetry strip */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={started ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, ease: EASE, delay: 0.75 }}
              className="mt-6 inline-flex flex-wrap items-center gap-x-3 gap-y-1.5 rounded-2xl border border-line bg-surface/85 px-4 py-2.5 font-mono text-[11px] text-smoke shadow-xs backdrop-blur"
            >
              <span className="inline-flex items-center gap-1.5 font-semibold text-ink">
                <Terminal size={13} className="text-royal" />
                <span>suite</span>
              </span>
              <span className="text-line">|</span>
              <span className="inline-flex items-center gap-1 text-mint">
                <CheckCircle2 size={12} /> selenium
              </span>
              <span className="inline-flex items-center gap-1 text-mint">
                <CheckCircle2 size={12} /> playwright
              </span>
              <span className="inline-flex items-center gap-1 text-mint">
                <CheckCircle2 size={12} /> pytest
              </span>
              <span className="inline-flex items-center gap-1 text-royal">
                <CheckCircle2 size={12} /> react · ts
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={started ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, ease: EASE, delay: 0.8 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <Magnetic strength={0.2}>
                <button
                  onClick={() => scrollTo("#work")}
                  className="btn-sheen group flex items-center gap-2.5 rounded-full bg-royal px-7 py-3.5 font-semibold text-white shadow-lg shadow-royal/30 transition-all duration-300 hover:bg-royal-deep hover:shadow-xl hover:shadow-royal/40 cursor-pointer"
                >
                  View projects
                  <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </Magnetic>
              <Magnetic strength={0.2}>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="group flex items-center gap-2.5 rounded-full border border-ink/15 bg-surface px-6 py-3.5 font-semibold text-ink shadow-sm transition-all duration-300 hover:border-royal/40 hover:text-royal cursor-pointer"
                >
                  <FileText size={16} className="text-royal transition-transform duration-300 group-hover:scale-110" />
                  View Resume
                </button>
              </Magnetic>
              <Magnetic strength={0.2}>
                <a
                  href={profile.resumeUrl}
                  download={profile.resumeFileName}
                  className="group flex items-center gap-2.5 rounded-full border border-line bg-surface/80 px-6 py-3.5 font-semibold text-smoke shadow-sm transition-all duration-300 hover:border-ink/40 hover:text-ink"
                >
                  <Download size={16} className="text-smoke transition-transform duration-300 group-hover:translate-y-0.5 group-hover:text-ink" />
                  Download PDF
                </a>
              </Magnetic>
            </motion.div>
          </div>

          {/* profile card */}
          <motion.div style={{ y: yCard }} className="relative lg:col-span-5">
            <HeroCard started={started} />
          </motion.div>
        </div>

        {/* stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={started ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: EASE, delay: 1 }}
          className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4"
        >
          {about.stats.map((s) => (
            <div key={s.label} className="bg-surface/85 px-6 py-6 backdrop-blur transition-colors hover:bg-surface">
              <p className="font-display text-3xl font-extrabold tracking-tight md:text-4xl">
                <Counter value={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-smoke">{s.label}</p>
            </div>
          ))}
        </motion.div>

        {/* trusted by */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={started ? { opacity: 1 } : {}}
          transition={{ delay: 1.25, duration: 0.8 }}
          className="mt-16 pb-16"
        >
          <p className="mb-6 text-center font-mono text-[10px] uppercase tracking-[0.35em] text-smoke">
            Core focus &amp; community
          </p>
          <Marquee
            items={trustedBy}
            separator="·"
            duration={38}
            className="opacity-70 [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]"
            itemClassName="font-display text-lg font-semibold text-ink/45 md:text-xl"
          />
        </motion.div>
      </div>
    </section>
  );
}
