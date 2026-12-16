import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, X, ArrowUpRight, FileText } from "lucide-react";
import { navLinks, profile } from "../data/portfolio";
import { scrollTo, getLenis } from "../lib/lenis";
import { EASE } from "./typography";
import Magnetic from "./Magnetic";

export default function Navbar({ started, onOpenResume }: { started: boolean; onOpenResume: () => void }) {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 60);
    setHidden(y > prev && y > 240 && !open);
  });

  // Track active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 220;
      const sectionIds = navLinks.map((l) => l.href.replace("#", ""));

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el) {
          const top = el.offsetTop;
          if (scrollPos >= top) {
            setActiveSection(`#${sectionIds[i]}`);
            return;
          }
        }
      }
      setActiveSection("");
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (open) getLenis()?.stop();
    else getLenis()?.start();
  }, [open]);

  const go = (href: string) => {
    setOpen(false);
    setTimeout(() => scrollTo(href), open ? 450 : 0);
  };

  return (
    <>
      <motion.header
        initial={{ y: -90, opacity: 0 }}
        animate={{ y: started ? (hidden ? -90 : 0) : -90, opacity: started ? (hidden ? 0 : 1) : 0 }}
        transition={{ duration: 0.55, ease: EASE }}
        className="fixed inset-x-0 top-3.5 sm:top-5 z-[100] flex justify-center px-3 sm:px-6 pointer-events-none"
      >
        <nav
          onMouseLeave={() => setHoveredHref(null)}
          className={`pointer-events-auto relative flex items-center gap-1 rounded-full border transition-all duration-300 backdrop-blur-2xl ${
            scrolled
              ? "border-line bg-white/88 dark:border-white/14 dark:bg-slate-950/85 px-2 py-1.5 shadow-[0_14px_40px_-10px_rgba(12,18,34,0.12)] dark:shadow-[0_16px_44px_-10px_rgba(0,0,0,0.65)]"
              : "border-white/80 bg-white/72 dark:border-white/10 dark:bg-slate-900/72 px-2.5 py-1.5 shadow-[0_10px_32px_-8px_rgba(12,18,34,0.08)] dark:shadow-[0_12px_36px_-8px_rgba(0,0,0,0.5)]"
          }`}
        >
          {/* Minimal hairline top sheen */}
          <div className="pointer-events-none absolute inset-x-8 top-0 h-[1px] bg-gradient-to-r from-transparent via-royal/30 dark:via-white/25 to-transparent" />

          {/* Left: Minimal Brand Mark */}
          <button
            type="button"
            onClick={() => scrollTo(0)}
            title="Scroll to top"
            className="group flex items-center gap-2 rounded-full px-3 py-1.5 transition-colors hover:bg-ink/[0.04] cursor-pointer"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-65" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-mint" />
            </span>
            <span className="font-display text-[13.5px] font-bold tracking-tight text-ink">
              saif<span className="font-mono font-medium text-royal">.dev</span>
            </span>
          </button>

          {/* Subtle divider */}
          <span className="hidden h-4 w-px bg-line lg:block mx-1" aria-hidden />

          {/* Center: Minimal Navigation Links with Sliding Active Pill */}
          <div className="hidden items-center gap-0.5 lg:flex">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href;
              const isHovered = hoveredHref === link.href;

              return (
                <button
                  key={link.href}
                  type="button"
                  onClick={() => go(link.href)}
                  onMouseEnter={() => setHoveredHref(link.href)}
                  className={`relative rounded-full px-3.5 py-1.5 text-[12.5px] tracking-tight transition-colors duration-200 cursor-pointer ${
                    isActive
                      ? "font-semibold text-ink"
                      : "font-medium text-smoke hover:text-ink"
                  }`}
                >
                  {/* Active sliding frosted pill */}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 rounded-full border border-line/80 bg-ink/[0.05] dark:border-white/12 dark:bg-white/[0.1]"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}

                  {/* Subtle hover wash when inactive */}
                  {!isActive && isHovered && (
                    <motion.span
                      layoutId="nav-hover-pill"
                      className="absolute inset-0 rounded-full bg-ink/[0.035] dark:bg-white/[0.05]"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    />
                  )}

                  <span className="relative z-10 flex items-center gap-1.5">
                    {isActive && <span className="h-1 w-1 rounded-full bg-royal" />}
                    <span>{link.label}</span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Subtle divider */}
          <span className="hidden h-4 w-px bg-line md:block mx-1" aria-hidden />

          {/* Right: Ghost Resume Link + Minimal Primary CTA */}
          <div className="hidden items-center gap-1 md:flex">
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12.5px] font-medium text-smoke transition-colors duration-200 hover:bg-ink/[0.04] hover:text-ink cursor-pointer"
            >
              <FileText size={13} className="text-royal/80" />
              <span>Resume</span>
            </button>

            <Magnetic strength={0.16}>
              <a
                href={`mailto:${profile.email}`}
                className="group relative inline-flex items-center gap-1.5 overflow-hidden rounded-full bg-slate-900 dark:bg-royal px-4 py-1.5 text-[12.5px] font-semibold text-white shadow-sm transition-all duration-200 hover:bg-royal dark:hover:bg-royal-deep"
              >
                <span>Let's talk</span>
                <ArrowUpRight
                  size={13}
                  strokeWidth={2.3}
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </Magnetic>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            className="ml-1 grid h-8 w-8 place-items-center rounded-full text-ink transition-colors hover:bg-ink/[0.06] lg:hidden cursor-pointer"
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </nav>
      </motion.header>

      {/* Mobile Menu Overlay Sheet */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.3, ease: EASE }}
            data-lenis-prevent
            className="fixed inset-x-4 top-20 z-[99] overflow-hidden rounded-3xl border border-line bg-surface/95 p-5 shadow-2xl shadow-ink/15 dark:shadow-black/65 backdrop-blur-2xl sm:mx-auto sm:max-w-md"
          >
            <div className="mb-3 flex items-center justify-between border-b border-line pb-3">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-mint" />
                </span>
                <span className="font-mono text-xs font-semibold text-mint">{profile.availability}</span>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-smoke">Dhaka, BD</span>
            </div>

            <div className="space-y-1">
              {navLinks.map((link, i) => {
                const isActive = activeSection === link.href;

                return (
                  <motion.button
                    key={link.href}
                    type="button"
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ delay: 0.04 * i, duration: 0.25 }}
                    onClick={() => go(link.href)}
                    className={`flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left transition-colors cursor-pointer ${
                      isActive ? "bg-royal/10 font-semibold text-royal" : "font-medium text-ink hover:bg-cloud"
                    }`}
                  >
                    <span className="font-display text-sm">{link.label}</span>
                    <span className="font-mono text-[11px] text-smoke/70">{link.index}</span>
                  </motion.button>
                );
              })}
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-line pt-4">
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  setTimeout(() => onOpenResume(), 300);
                }}
                className="flex w-full items-center justify-center gap-2 rounded-2xl border border-line bg-cloud px-4 py-3 font-display text-xs font-semibold text-ink transition-colors hover:border-royal/40 hover:text-royal cursor-pointer"
              >
                <FileText size={14} className="text-royal" />
                <span>Resume</span>
              </button>
              <a
                href={`mailto:${profile.email}`}
                className="flex w-full items-center justify-center gap-1.5 rounded-2xl bg-slate-900 dark:bg-royal px-4 py-3 font-display text-xs font-semibold text-white transition-colors hover:bg-royal dark:hover:bg-royal-deep"
              >
                <span>Let's talk</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
