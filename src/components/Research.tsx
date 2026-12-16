import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Compass,
  GitBranch,
  HelpCircle,
  Microscope,
  Target,
  XCircle,
} from "lucide-react";
import { thesis } from "../data/portfolio";
import { EASE, SectionHeading } from "./typography";

type ThesisTab = "objectives" | "methodology" | "scope";

export default function Research() {
  const [activeTab, setActiveTab] = useState<ThesisTab>("objectives");

  return (
    <section id="research" className="relative border-t border-line bg-cloud px-6 py-24 md:px-10 md:py-36">
      <div className="mx-auto max-w-[1200px]">
        <SectionHeading
          index="05"
          eyebrow="Undergraduate Thesis"
          title="Undergraduate thesis"
          accentWord="thesis"
          right={
            <p className="flex max-w-xs items-start gap-3 text-sm leading-relaxed text-smoke">
              <Microscope size={16} className="mt-0.5 shrink-0 text-royal" />
              Static code metrics defect prediction on NASA PROMISE (CM1, KC1, PC1, JM1) using ensemble ML &amp; SHAP.
            </p>
          }
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Thesis Title, Problem Statement & Expected Outcome */}
          <motion.article
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-6% 0px" }}
            transition={{ duration: 0.8, ease: EASE }}
            className="card flex flex-col justify-between rounded-3xl p-7 md:p-9 lg:col-span-5"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-royal/10 px-3.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.15em] text-royal">
                  Undergraduate Thesis
                </span>
                <span className="rounded-full border border-line bg-cloud px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-smoke">
                  NASA PROMISE · CM1 · KC1 · PC1 · JM1
                </span>
              </div>

              <h3 className="mt-5 font-display text-2xl font-bold leading-snug tracking-tight md:text-[1.6rem]">
                “{thesis.title}”
              </h3>

              <div className="mt-6">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-royal">
                  Problem Statement
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-smoke">{thesis.problemStatement}</p>
              </div>
            </div>

            <div className="mt-7 rounded-2xl border border-mint/25 bg-mint/[0.06] p-5">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-mint">
                Expected Outcome
              </p>
              <p className="mt-2 text-[13px] leading-relaxed text-ink">{thesis.expectedOutcome}</p>
            </div>
          </motion.article>

          {/* Right: Interactive Thesis Explorer (Objectives & RQs, 8-Step Methodology, Scope) */}
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-6% 0px" }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
            className="card flex flex-col rounded-3xl p-6 md:p-8 lg:col-span-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
              <div className="flex items-center gap-2.5">
                <span className="grid h-8 w-8 place-items-center rounded-xl bg-royal/10 text-royal">
                  <GitBranch size={16} />
                </span>
                <div>
                  <p className="font-display text-sm font-bold text-ink">Thesis Blueprint</p>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-smoke">
                    Objectives · Questions · Methodology · Scope
                  </p>
                </div>
              </div>

              <div className="inline-flex flex-wrap rounded-full border border-line bg-cloud p-1 text-xs font-semibold">
                {[
                  { id: "objectives" as const, label: "01 Objectives & RQs" },
                  { id: "methodology" as const, label: "02 Methodology" },
                  { id: "scope" as const, label: "03 Scope & Setup" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`rounded-full px-3.5 py-1.5 transition-all cursor-pointer ${
                      activeTab === tab.id ? "bg-royal text-white shadow-xs" : "text-smoke hover:text-ink"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 flex-1">
              <AnimatePresence mode="wait">
                {activeTab === "objectives" && (
                  <motion.div
                    key="objectives"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-6"
                  >
                    {/* Research Objectives */}
                    <div>
                      <div className="mb-3 flex items-center gap-2">
                        <Target size={15} className="text-royal" />
                        <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-royal">
                          Research Objectives
                        </h4>
                      </div>
                      <div className="grid gap-3 sm:grid-cols-2">
                        {thesis.objectives.map((obj, idx) => (
                          <div
                            key={obj}
                            className="flex items-start gap-3 rounded-2xl border border-line bg-cloud/60 p-4"
                          >
                            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-lg bg-royal/10 font-mono text-[11px] font-bold text-royal">
                              {idx + 1}
                            </span>
                            <p className="text-[13px] leading-relaxed text-smoke">{obj}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Research Questions */}
                    <div>
                      <div className="mb-3 flex items-center gap-2">
                        <HelpCircle size={15} className="text-mint" />
                        <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-mint">
                          Research Questions
                        </h4>
                      </div>
                      <div className="space-y-2.5">
                        {thesis.researchQuestions.map((rq) => (
                          <div
                            key={rq.id}
                            className="flex items-start gap-3 rounded-2xl border border-line bg-cloud/60 px-4 py-3.5"
                          >
                            <span className="rounded-full bg-mint/10 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-mint">
                              {rq.id}
                            </span>
                            <p className="text-[13px] leading-relaxed text-ink">{rq.question}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === "methodology" && (
                  <motion.div
                    key="methodology"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="grid gap-3 sm:grid-cols-2"
                  >
                    {thesis.methodology.map((item) => (
                      <div
                        key={item.step}
                        className="rounded-2xl border border-line bg-cloud/60 p-4 transition-colors hover:border-royal/30"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <h4 className="font-display text-sm font-bold text-ink">{item.title}</h4>
                          <span className="rounded-full bg-royal/10 px-2.5 py-0.5 font-mono text-[10px] font-bold text-royal">
                            {item.step}
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-smoke">{item.detail}</p>
                      </div>
                    ))}
                  </motion.div>
                )}

                {activeTab === "scope" && (
                  <motion.div
                    key="scope"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-5"
                  >
                    <div className="grid gap-4 sm:grid-cols-2">
                      {/* In Scope */}
                      <div className="rounded-2xl border border-mint/25 bg-mint/[0.05] p-5">
                        <div className="mb-3 flex items-center gap-2">
                          <CheckCircle2 size={15} className="text-mint" />
                          <h4 className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-mint">
                            In Scope
                          </h4>
                        </div>
                        <ul className="space-y-2.5">
                          {thesis.scope.inScope.map((item) => (
                            <li key={item} className="flex items-start gap-2 text-xs leading-relaxed text-ink">
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-mint" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Out of Scope */}
                      <div className="rounded-2xl border border-line bg-cloud/60 p-5">
                        <div className="mb-3 flex items-center gap-2">
                          <XCircle size={15} className="text-smoke" />
                          <h4 className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-smoke">
                            Out of Scope
                          </h4>
                        </div>
                        <ul className="space-y-2.5">
                          {thesis.scope.outOfScope.map((item) => (
                            <li key={item} className="flex items-start gap-2 text-xs leading-relaxed text-smoke">
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-smoke/60" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Exact Stack & Evaluation Summary from Thesis */}
                    <div className="rounded-2xl border border-line bg-cloud/60 p-5">
                      <div className="mb-3 flex items-center gap-2">
                        <Compass size={15} className="text-royal" />
                        <h4 className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-royal">
                          Datasets, Classifiers &amp; Metrics
                        </h4>
                      </div>
                      <div className="grid gap-3 sm:grid-cols-2">
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-wider text-smoke">
                            NASA PROMISE Datasets
                          </p>
                          <div className="mt-1.5 flex flex-wrap gap-1.5">
                            {thesis.datasets.map((d) => (
                              <span
                                key={d}
                                className="rounded-full border border-line bg-surface px-2.5 py-0.5 font-mono text-[11px] font-medium text-ink"
                              >
                                {d}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-wider text-smoke">
                            Ensemble Models
                          </p>
                          <div className="mt-1.5 flex flex-wrap gap-1.5">
                            {thesis.ensembleModels.map((m) => (
                              <span
                                key={m}
                                className="rounded-full bg-royal/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-royal"
                              >
                                {m}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-wider text-smoke">
                            Baseline Single Classifiers
                          </p>
                          <div className="mt-1.5 flex flex-wrap gap-1.5">
                            {thesis.singleClassifiers.map((c) => (
                              <span
                                key={c}
                                className="rounded-full border border-line bg-surface px-2.5 py-0.5 font-mono text-[11px] text-smoke"
                              >
                                {c}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-wider text-smoke">
                            Evaluation &amp; Significance
                          </p>
                          <div className="mt-1.5 flex flex-wrap gap-1.5">
                            {thesis.metrics.map((metric) => (
                              <span
                                key={metric}
                                className="rounded-full bg-mint/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-mint"
                              >
                                {metric}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
