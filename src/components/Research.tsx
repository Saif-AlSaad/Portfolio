import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Cpu,
  Database,
  FileText,
  GitBranch,
  Layers,
  Microscope,
  Sparkles,
  Trophy,
} from "lucide-react";
import { researchInterests } from "../data/portfolio";
import { EASE, FadeUp, SectionHeading } from "./typography";
import { scrollTo } from "../lib/lenis";

type VisualTab = "pipeline" | "models" | "shap";

const pipelineStages = [
  {
    step: "01",
    title: "NASA PROMISE Dataset",
    subtitle: "Static software metric extraction",
    detail: "Module-level code complexity, size, and structure metrics prepared for supervised defect classification.",
    icon: Database,
    accent: "from-sky-500/15 to-royal/15 text-royal border-royal/25",
  },
  {
    step: "02",
    title: "Ensemble Classifiers",
    subtitle: "Random Forest · XGBoost · Gradient Boosting",
    detail: "Trained and benchmarked parallel bagging and sequential boosting ensembles on software defect labels.",
    icon: Layers,
    accent: "from-royal/15 to-indigo-500/15 text-royal border-royal/25",
  },
  {
    step: "03",
    title: "Multi-Metric Evaluation",
    subtitle: "Accuracy · F1-Score · AUC-ROC",
    detail: "Cross-evaluated classification performance to balance overall correctness with minority defect recall.",
    icon: BarChart3,
    accent: "from-indigo-500/15 to-violet-500/15 text-indigo-500 dark:text-indigo-400 border-indigo-500/25",
  },
  {
    step: "04",
    title: "SHAP Interpretability",
    subtitle: "Feature importance for QA triage",
    detail: "Attributed model predictions back to code metrics so QA engineers know where to focus test effort.",
    icon: Sparkles,
    accent: "from-mint/15 to-emerald-500/15 text-mint border-mint/30",
  },
];

const ensembleModels = [
  {
    id: "rf",
    name: "Random Forest",
    family: "Bagging Ensemble",
    summary:
      "Builds an ensemble of decorrelated decision trees via bootstrap sampling and feature subsampling, reducing variance and resisting overfitting on noisy static code metrics.",
    strengths: ["Variance reduction", "Handles non-linear thresholds", "Native feature splits"],
    badge: "Parallel Trees",
  },
  {
    id: "xgb",
    name: "XGBoost",
    family: "Regularized Boosting",
    summary:
      "Optimizes gradient-boosted trees with L1/L2 regularization and second-order gradients, excelling at structured tabular benchmarks like NASA PROMISE.",
    strengths: ["L1/L2 regularization", "Class-imbalance weighting", "Fast split finding"],
    badge: "Gradient + Reg",
  },
  {
    id: "gb",
    name: "Gradient Boosting",
    family: "Sequential Boosting",
    summary:
      "Iteratively fits new shallow learners to prior residual errors, sharpening decision boundaries around subtle defect-prone modules.",
    strengths: ["Residual error focus", "Smooth probability calibration", "Strong baseline"],
    badge: "Sequential Fit",
  },
];

const evaluationMetrics = [
  {
    name: "Accuracy",
    purpose: "Overall prediction correctness across defective and clean modules.",
    role: "Baseline sanity check",
  },
  {
    name: "F1-Score",
    purpose: "Harmonic mean of precision & recall — crucial when defective modules are the minority class.",
    role: "Imbalance-aware balance",
  },
  {
    name: "AUC-ROC",
    purpose: "Threshold-independent ranking ability separating defect-prone from clean modules.",
    role: "Discrimination power",
  },
];

const shapMetricSignals = [
  { label: "Cyclomatic Complexity", direction: "positive", width: "86%", note: "Higher branching raises defect risk" },
  { label: "Lines of Code (LOC)", direction: "positive", width: "74%", note: "Larger modules expand fault surface" },
  { label: "Halstead Volume & Effort", direction: "positive", width: "66%", note: "Dense operators increase cognitive load" },
  { label: "Unique Operators / Operands", direction: "negative", width: "44%", note: "Clean modular bounds lower risk" },
];

export default function Research({ onOpenResume }: { onOpenResume: () => void }) {
  const [activeTab, setActiveTab] = useState<VisualTab>("pipeline");
  const [selectedModel, setSelectedModel] = useState<string>("xgb");

  const currentModel = ensembleModels.find((m) => m.id === selectedModel) ?? ensembleModels[0];

  return (
    <section id="research" className="relative border-t border-line bg-cloud px-6 py-24 md:px-10 md:py-36">
      <div className="mx-auto max-w-[1200px]">
        <SectionHeading
          index="05"
          eyebrow="Scholarship"
          title="Thesis & research"
          accentWord="research"
          right={
            <p className="flex max-w-xs items-start gap-3 text-sm leading-relaxed text-smoke">
              <Microscope size={16} className="mt-0.5 shrink-0 text-royal" />
              Undergraduate thesis applying ensemble machine learning and SHAP explainability to software defect prediction.
            </p>
          }
        />

        {/* Visual Flagship Thesis Grid */}
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Flagship Thesis Card */}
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
                <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-royal to-indigo-500 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-white shadow-xs">
                  <Trophy size={10} /> NASA PROMISE
                </span>
              </div>

              <h3 className="mt-5 font-display text-2xl font-bold leading-snug tracking-tight md:text-[1.65rem]">
                An AI-Based Approach for Software Defect Prediction Using Ensemble Machine Learning Models
              </h3>

              <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-smoke">
                Saif Al Saad · Daffodil International University
              </p>

              <p className="mt-5 text-sm leading-relaxed text-smoke">
                Early defect prediction helps QA engineers prioritize testing where bugs are most likely to hide. In my
                undergraduate thesis, I trained and compared{" "}
                <span className="font-semibold text-ink">Random Forest</span>,{" "}
                <span className="font-semibold text-ink">XGBoost</span>, and{" "}
                <span className="font-semibold text-ink">Gradient Boosting</span> classifiers on the{" "}
                <span className="font-semibold text-ink">NASA PROMISE</span> dataset, evaluating them across Accuracy,
                F1-score, and AUC-ROC with <span className="font-semibold text-ink">SHAP</span> feature-importance
                interpretation.
              </p>

              {/* Key methodology pills */}
              <div className="mt-6 grid grid-cols-2 gap-2.5">
                <div className="rounded-xl border border-line bg-cloud/70 px-3.5 py-2.5">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-smoke">Models</p>
                  <p className="mt-0.5 text-xs font-semibold text-ink">RF · XGBoost · GB</p>
                </div>
                <div className="rounded-xl border border-line bg-cloud/70 px-3.5 py-2.5">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-smoke">Interpretability</p>
                  <p className="mt-0.5 text-xs font-semibold text-ink">SHAP Feature Impact</p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-line pt-6">
              <button
                type="button"
                onClick={onOpenResume}
                className="group inline-flex items-center gap-2 rounded-full bg-royal px-5 py-2.5 text-xs font-semibold text-white shadow-sm shadow-royal/25 transition-colors hover:bg-royal-deep cursor-pointer"
              >
                <FileText size={13} />
                View in Resume
                <ArrowRight size={13} className="transition-transform duration-300 group-hover:translate-x-0.5" />
              </button>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("#contact");
                }}
                className="group inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-4 py-2.5 text-xs font-semibold text-smoke transition-colors hover:border-royal/40 hover:text-royal"
              >
                Discuss thesis
                <ArrowUpRight size={13} className="transition-transform duration-300 group-hover:rotate-45" />
              </a>
            </div>
          </motion.article>

          {/* Right: Interactive Visual Methodology & Explainability Studio */}
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-6% 0px" }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
            className="card flex flex-col rounded-3xl p-6 md:p-8 lg:col-span-7"
          >
            {/* Interactive Tabs Header */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
              <div className="flex items-center gap-2">
                <span className="grid h-8 w-8 place-items-center rounded-xl bg-royal/10 text-royal">
                  <GitBranch size={16} />
                </span>
                <div>
                  <p className="font-display text-sm font-bold text-ink">Interactive Study Explorer</p>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-smoke">
                    Pipeline · Ensemble Models · SHAP Explainability
                  </p>
                </div>
              </div>

              <div className="inline-flex rounded-full border border-line bg-cloud p-1 text-xs font-semibold">
                {[
                  { id: "pipeline" as const, label: "01 Pipeline" },
                  { id: "models" as const, label: "02 Models" },
                  { id: "shap" as const, label: "03 Metrics & SHAP" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`rounded-full px-3.5 py-1.5 transition-all cursor-pointer ${
                      activeTab === tab.id
                        ? "bg-royal text-white shadow-xs"
                        : "text-smoke hover:text-ink"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Visual Stage Content */}
            <div className="mt-6 flex-1">
              <AnimatePresence mode="wait">
                {activeTab === "pipeline" && (
                  <motion.div
                    key="pipeline"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-3.5"
                  >
                    {pipelineStages.map((stage, idx) => {
                      const Icon = stage.icon;
                      return (
                        <div key={stage.step} className="relative">
                          <div className="flex items-start gap-4 rounded-2xl border border-line bg-cloud/60 p-4 transition-colors hover:border-royal/30">
                            <div
                              className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl border bg-gradient-to-br ${stage.accent}`}
                            >
                              <Icon size={18} />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <h4 className="font-display text-sm font-bold text-ink">{stage.title}</h4>
                                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-royal">
                                  Stage {stage.step}
                                </span>
                              </div>
                              <p className="mt-0.5 font-mono text-[11px] text-royal/90">{stage.subtitle}</p>
                              <p className="mt-1.5 text-xs leading-relaxed text-smoke">{stage.detail}</p>
                            </div>
                          </div>
                          {idx < pipelineStages.length - 1 && (
                            <div className="ml-9 h-3 w-px bg-gradient-to-b from-royal/40 to-line" />
                          )}
                        </div>
                      );
                    })}
                  </motion.div>
                )}

                {activeTab === "models" && (
                  <motion.div
                    key="models"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="flex h-full flex-col justify-between gap-5"
                  >
                    {/* Model Selector Cards */}
                    <div className="grid gap-3 sm:grid-cols-3">
                      {ensembleModels.map((model) => {
                        const active = model.id === selectedModel;
                        return (
                          <button
                            key={model.id}
                            type="button"
                            onClick={() => setSelectedModel(model.id)}
                            className={`rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                              active
                                ? "border-royal bg-royal/[0.08] shadow-sm"
                                : "border-line bg-cloud/60 hover:border-royal/35"
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <Cpu size={15} className={active ? "text-royal" : "text-smoke"} />
                              <span className="rounded-full bg-surface px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-smoke border border-line">
                                {model.badge}
                              </span>
                            </div>
                            <p className="mt-3 font-display text-sm font-bold text-ink">{model.name}</p>
                            <p className="mt-0.5 font-mono text-[10px] text-royal">{model.family}</p>
                          </button>
                        );
                      })}
                    </div>

                    {/* Selected Model Breakdown */}
                    <div className="rounded-2xl border border-line bg-cloud/60 p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <span className="font-mono text-[10px] uppercase tracking-widest text-royal">
                            Classifier Focus · {currentModel.family}
                          </span>
                          <h4 className="mt-1 font-display text-lg font-bold text-ink">{currentModel.name}</h4>
                        </div>
                        <span className="rounded-full bg-mint/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-mint">
                          Benchmarked on PROMISE
                        </span>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-smoke">{currentModel.summary}</p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {currentModel.strengths.map((s) => (
                          <span
                            key={s}
                            className="rounded-full border border-line bg-surface px-3 py-1 font-mono text-[11px] text-ink"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Architecture comparison note */}
                    <div className="rounded-2xl border border-dashed border-royal/30 bg-royal/[0.04] px-4 py-3 text-xs text-smoke">
                      Comparing <strong className="text-ink">bagging</strong> (Random Forest) against{" "}
                      <strong className="text-ink">boosting</strong> (XGBoost &amp; Gradient Boosting) reveals how tree
                      ensembles trade off bias, variance, and recall on skewed software defect datasets.
                    </div>
                  </motion.div>
                )}

                {activeTab === "shap" && (
                  <motion.div
                    key="shap"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-5"
                  >
                    {/* Evaluation Metrics Row */}
                    <div className="grid gap-3 sm:grid-cols-3">
                      {evaluationMetrics.map((m) => (
                        <div key={m.name} className="rounded-2xl border border-line bg-cloud/60 p-4">
                          <span className="font-mono text-[10px] uppercase tracking-wider text-royal">{m.role}</span>
                          <h4 className="mt-1 font-display text-base font-bold text-ink">{m.name}</h4>
                          <p className="mt-1.5 text-xs leading-relaxed text-smoke">{m.purpose}</p>
                        </div>
                      ))}
                    </div>

                    {/* Conceptual SHAP Feature Attribution Diagram */}
                    <div className="rounded-2xl border border-line bg-cloud/60 p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                        <div>
                          <p className="font-display text-sm font-bold text-ink">
                            SHAP Feature Importance Interpretation
                          </p>
                          <p className="font-mono text-[10px] uppercase tracking-wider text-smoke">
                            Conceptual attribution flow · Static code metric signals
                          </p>
                        </div>
                        <div className="flex items-center gap-3 font-mono text-[10px]">
                          <span className="flex items-center gap-1 text-rose-500">
                            <span className="h-2 w-2 rounded-full bg-rose-500" /> + Defect Risk
                          </span>
                          <span className="flex items-center gap-1 text-mint">
                            <span className="h-2 w-2 rounded-full bg-mint" /> − Defect Risk
                          </span>
                        </div>
                      </div>

                      <div className="space-y-3">
                        {shapMetricSignals.map((sig, idx) => (
                          <div key={sig.label} className="space-y-1">
                            <div className="flex items-center justify-between gap-2 text-xs">
                              <span className="font-medium text-ink">{sig.label}</span>
                              <span className="font-mono text-[10px] text-smoke">{sig.note}</span>
                            </div>
                            <div className="h-2 overflow-hidden rounded-full bg-ink/[0.07]">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: sig.width }}
                                transition={{ duration: 0.7, ease: EASE, delay: idx * 0.08 }}
                                className={`h-full rounded-full ${
                                  sig.direction === "positive"
                                    ? "bg-gradient-to-r from-amber-500 to-rose-500"
                                    : "bg-gradient-to-r from-royal to-mint"
                                }`}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        {/* research interests */}
        <FadeUp delay={0.1}>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 rounded-2xl border border-line bg-surface px-6 py-5 shadow-sm">
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-smoke">Focus areas</span>
            {researchInterests.map((interest) => (
              <span
                key={interest}
                className="rounded-full bg-royal/[0.06] px-4 py-1.5 text-[13px] font-medium text-ink transition-colors hover:bg-royal/[0.12] hover:text-royal"
              >
                {interest}
              </span>
            ))}
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
