import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  BrainCircuit,
  Braces,
  CheckCircle2,
  Database,
  FlaskConical,
  Layout,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { exploringNow, skillGroups } from "../data/portfolio";
import { scrollTo } from "../lib/lenis";
import { EASE, FadeUp, SectionHeading } from "./typography";

const icons: Record<string, typeof Braces> = {
  qa: ShieldCheck,
  languages: Braces,
  web: Layout,
  databases: Database,
  ml: BrainCircuit,
  tools: Wrench,
};

interface SkillEvidence {
  title: string;
  context: string;
  stack: string;
  target: string;
  href?: string;
}

const skillProofMap: Record<string, SkillEvidence[]> = {
  qa: [
    {
      title: "Daraz E-Commerce Test Suite",
      context: "Automated login, search, price & cart workflows using Selenium WebDriver and POM",
      stack: "Selenium · Python · POM",
      target: "#work",
    },
    {
      title: "MoveOn Automation",
      context: "End-to-end browser test automation across auth, catalog, cost calculator & navigation",
      stack: "Playwright · Java · POM",
      target: "#work",
      href: "https://github.com/Saif-AlSaad/MoveOn_Automation",
    },
    {
      title: "Manual Testing & QA Execution",
      context: "Structured test case design, boundary/negative testing, defect logging & Agile QA",
      stack: "Manual Testing · Test Cases · Bug Reports",
      target: "#journey",
    },
    {
      title: "Bug Hunter (QA Simulation Game)",
      context: "100-level gamified QA simulator for bug discovery, severity assessment & reproduction",
      stack: "QA Game · Severity Triage · Reproduction",
      target: "#work",
    },
  ],
  languages: [
    {
      title: "Bug Hunter & VirtualRoom",
      context: "Type-safe frontend architectures, progression state & 3D scene logic",
      stack: "TypeScript",
      target: "#work",
    },
    {
      title: "Daraz E-Commerce Test Suite",
      context: "Object-oriented Page Object Model classes and modular Pytest suites",
      stack: "Python · OOP",
      target: "#work",
    },
    {
      title: "FinTrack & JobHub",
      context: "Interactive finance reports and full-stack REST API services",
      stack: "JavaScript · Python",
      target: "#work",
    },
  ],
  web: [
    {
      title: "JobHub Placement Platform",
      context: "Role-based dashboards, real-time chat, notifications & resume parsing",
      stack: "React 19 · Tailwind CSS",
      target: "#work",
    },
    {
      title: "FinTrack",
      context: "Responsive personal finance tracker with interactive spending charts",
      stack: "HTML5 · CSS3 · JS",
      target: "#work",
    },
    {
      title: "VirtualRoom & Bug Hunter",
      context: "Browser-based 3D room planner and gamified QA simulator UI",
      stack: "React · Three.js · Vite",
      target: "#work",
    },
  ],
  databases: [
    {
      title: "JobHub Placement Platform",
      context: "Relational schema & persistence with SQLAlchemy and JWT auth",
      stack: "SQLAlchemy · Relational DB",
      target: "#work",
    },
    {
      title: "Academic & Full-Stack Builds",
      context: "Structured schemas, queries & managed backend persistence",
      stack: "MySQL · Supabase",
      target: "#journey",
    },
  ],
  ml: [
    {
      title: "Undergraduate Thesis (NASA PROMISE)",
      context: "Defect prediction with Random Forest, XGBoost, Gradient Boosting & SHAP",
      stack: "CM1 · KC1 · PC1 · JM1",
      target: "#research",
    },
    {
      title: "JobHub Semantic Match Engine",
      context: "Hybrid AI scoring combining TF-IDF similarity, skill & experience fit",
      stack: "TF-IDF · Hybrid Scoring",
      target: "#work",
    },
    {
      title: "FinTrack AI Layer",
      context: "Spending anomaly detection and natural-language queries over transactions",
      stack: "Local LLM · Anomaly Detection",
      target: "#work",
    },
  ],
  tools: [
    {
      title: "Daraz E-Commerce Test Suite",
      context: "Browser automation, HTML test reports, logging & screenshot capture",
      stack: "Selenium · Git · GitHub",
      target: "#work",
    },
    {
      title: "FinTrack Local AI",
      context: "Private natural-language finance queries without external paid APIs",
      stack: "Ollama Local LLM",
      target: "#work",
    },
    {
      title: "MoveOn Automation (Playwright)",
      context: "Cross-browser E2E automation framework in Java using Page Object Model",
      stack: "Playwright · Java · GitHub",
      target: "#work",
      href: "https://github.com/Saif-AlSaad/MoveOn_Automation",
    },
  ],
};

export default function Skills() {
  const [selectedId, setSelectedId] = useState<string>(skillGroups[0].id);

  const activeGroup = skillGroups.find((g) => g.id === selectedId) ?? skillGroups[0];
  const activeProof = skillProofMap[activeGroup.id] ?? [];
  const ActiveIcon = icons[activeGroup.id] ?? Braces;

  return (
    <section id="arsenal" className="relative border-t border-line bg-white dark:bg-[#0b1120] px-6 py-24 md:px-10 md:py-36">
      <div className="mx-auto max-w-[1200px]">
        <SectionHeading
          index="02"
          eyebrow="Core competencies"
          title="Technical depth, proven"
          accentWord="proven"
          right={
            <p className="max-w-xs text-sm leading-relaxed text-smoke">
              Select any skill category to inspect the real projects, tests, and research where it was applied.
            </p>
          }
        />

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Interactive Skill-to-Project Evidence Panel */}
          <div className="lg:col-span-5">
            <FadeUp>
              <div className="card rounded-2xl p-6 md:p-7">
                <div className="flex items-start justify-between gap-3 border-b border-line pb-5">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-royal/10 text-royal">
                      <ActiveIcon size={18} />
                    </span>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-royal">
                        Applied Work · {activeGroup.index}
                      </p>
                      <h3 className="font-display text-lg font-bold tracking-tight text-ink">
                        {activeGroup.title}
                      </h3>
                    </div>
                  </div>
                  <span className="rounded-full bg-mint/10 px-2.5 py-1 font-mono text-[10px] font-semibold text-mint">
                    {activeProof.length} {activeProof.length === 1 ? "item" : "items"}
                  </span>
                </div>

                {/* Quick domain switcher pills */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {skillGroups.map((g) => {
                    const active = g.id === activeGroup.id;
                    return (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() => setSelectedId(g.id)}
                        className={`rounded-full px-3 py-1 font-mono text-[10px] font-medium transition-all cursor-pointer ${
                          active
                            ? "bg-royal text-white shadow-xs"
                            : "border border-line bg-cloud text-smoke hover:border-royal/40 hover:text-ink"
                        }`}
                      >
                        {g.title}
                      </button>
                    );
                  })}
                </div>

                {/* Proof-of-work list */}
                <div className="mt-5 min-h-[260px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeGroup.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.22 }}
                      className="space-y-2.5"
                    >
                      {activeProof.map((ev) => {
                        const itemBody = (
                          <>
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5">
                                <CheckCircle2 size={13} className="shrink-0 text-mint" />
                                <p className="truncate text-sm font-semibold text-ink group-hover:text-royal">
                                  {ev.title}
                                </p>
                              </div>
                              <p className="mt-1 text-xs leading-relaxed text-smoke">{ev.context}</p>
                              <span className="mt-2 inline-block rounded-full bg-surface px-2.5 py-0.5 font-mono text-[10px] text-royal border border-line">
                                {ev.stack}
                              </span>
                            </div>
                            <ArrowUpRight
                              size={14}
                              className="mt-0.5 shrink-0 text-smoke transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-royal"
                            />
                          </>
                        );
                        const cardClasses =
                          "group flex w-full items-start justify-between gap-3 rounded-xl border border-line bg-cloud/65 p-3.5 text-left transition-all hover:border-royal/40 hover:bg-cloud cursor-pointer";

                        if (ev.href) {
                          return (
                            <a
                              key={ev.title}
                              href={ev.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={cardClasses}
                            >
                              {itemBody}
                            </a>
                          );
                        }

                        return (
                          <button
                            key={ev.title}
                            type="button"
                            onClick={() => scrollTo(ev.target)}
                            className={cardClasses}
                          >
                            {itemBody}
                          </button>
                        );
                      })}
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Exploring strip */}
                <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-line pt-5">
                  <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-royal">
                    <FlaskConical size={12} /> Exploring:
                  </span>
                  {exploringNow.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() =>
                        setSelectedId(
                          item.includes("SHAP") || item.includes("Ensemble") ? "ml" : "tools"
                        )
                      }
                      className="rounded-full bg-royal/[0.08] px-3 py-1 text-xs font-medium text-royal transition-colors hover:bg-royal hover:text-white cursor-pointer"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            </FadeUp>
          </div>

          {/* Interactive category cards */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {skillGroups.map((group, i) => {
              const Icon = icons[group.id] ?? Braces;
              const isSelected = group.id === activeGroup.id;

              return (
                <motion.button
                  key={group.id}
                  type="button"
                  onClick={() => setSelectedId(group.id)}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-5% 0px" }}
                  transition={{ duration: 0.7, ease: EASE, delay: (i % 2) * 0.1 }}
                  className={`card rounded-2xl p-6 text-left transition-all cursor-pointer ${
                    isSelected
                      ? "!border-royal/60 ring-1 ring-royal/30 shadow-md"
                      : "hover:border-royal/35"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className={`grid h-10 w-10 place-items-center rounded-xl transition-colors ${
                          isSelected
                            ? "bg-royal text-white shadow-sm shadow-royal/30"
                            : "bg-gradient-to-br from-royal/10 to-indigo-500/10 text-royal"
                        }`}
                      >
                        <Icon size={18} strokeWidth={1.8} />
                      </span>
                      <div>
                        <h3 className="font-display text-base font-bold tracking-tight text-ink">{group.title}</h3>
                        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-smoke">{group.blurb}</p>
                      </div>
                    </div>
                    {isSelected && (
                      <span className="h-2 w-2 shrink-0 rounded-full bg-royal shadow-[0_0_8px_rgba(37,99,235,0.8)]" />
                    )}
                  </div>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {group.items.map((item, j) => (
                      <motion.span
                        key={item}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 + j * 0.04, duration: 0.35 }}
                        className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                          isSelected
                            ? "border-royal/30 bg-royal/[0.06] text-ink"
                            : "border-line bg-cloud text-smoke group-hover:border-royal/40"
                        }`}
                      >
                        {item}
                      </motion.span>
                    ))}
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
