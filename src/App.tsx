import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { initLenis, getLenis } from "./lib/lenis";
import { initCardSpotlight } from "./lib/atmosphere";
import { useTheme } from "./lib/theme";
import Preloader from "./components/Preloader";
import Navbar from "./components/Navbar";
import PullCord from "./components/PullCord";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Journey from "./components/Journey";
import Research from "./components/Research";
import Contact from "./components/Contact";
import ResumeModal from "./components/ResumeModal";

const PRELOADER_SESSION_KEY = "portfolio_preloader_seen";

function shouldShowPreloader(): boolean {
  if (typeof window === "undefined") return false;
  try {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
    return sessionStorage.getItem(PRELOADER_SESSION_KEY) !== "1";
  } catch {
    return true;
  }
}

export default function App() {
  const [loading, setLoading] = useState(shouldShowPreloader);
  const [resumeOpen, setResumeOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });

  useEffect(() => {
    initLenis();
    return initCardSpotlight();
  }, []);

  useEffect(() => {
    const lenis = getLenis();
    if (loading) {
      lenis?.stop();
      document.body.style.overflow = "hidden";
    } else {
      lenis?.start();
      document.body.style.overflow = "";
    }
  }, [loading]);

  return (
    <div className="relative min-h-screen bg-cloud font-body text-ink antialiased selection:bg-royal selection:text-white">
      {/* subtle tactile grain overlay */}
      <div aria-hidden className="film-grain pointer-events-none fixed inset-0 z-[90]" />

      <AnimatePresence>
        {loading && (
          <Preloader
            key="preloader"
            onComplete={() => {
              try {
                sessionStorage.setItem(PRELOADER_SESSION_KEY, "1");
              } catch {
                /* ignore storage errors */
              }
              setLoading(false);
            }}
          />
        )}
      </AnimatePresence>

      {/* scroll progress */}
      <motion.div
        className="fixed inset-x-0 top-0 z-[110] h-[2.5px] origin-left bg-gradient-to-r from-royal via-indigo-500 to-sky-400"
        style={{ scaleX: progress }}
      />

      <Navbar started={!loading} onOpenResume={() => setResumeOpen(true)} />
      <PullCord theme={theme} started={!loading} onToggle={toggleTheme} />

      <main>
        <Hero started={!loading} onOpenResume={() => setResumeOpen(true)} />
        <About />
        <Skills />
        <Projects />
        <Journey />
        <Research />
        <Contact onOpenResume={() => setResumeOpen(true)} />
      </main>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
