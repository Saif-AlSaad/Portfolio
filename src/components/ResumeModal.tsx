import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  MapPin,
  Mail,
  X,
  CheckCircle2,
  Users,
  Code2,
  FolderGit2,
} from "lucide-react";
import {
  about,
  additionalStrengths,
  education,
  experience,
  profile,
  projects,
  skillGroups,
} from "../data/portfolio";
import { GithubIcon, LinkedinIcon } from "./icons";
import { getLenis } from "../lib/lenis";

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export default function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (open) {
      document.body.style.overflow = "hidden";
      getLenis()?.stop();
      window.addEventListener("keydown", onKeyDown);
    } else {
      document.body.style.overflow = "";
      getLenis()?.start();
    }
    return () => {
      document.body.style.overflow = "";
      getLenis()?.start();
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  const linkedin = profile.socials.find((s) => s.label === "LinkedIn");
  const github = profile.socials.find((s) => s.label === "GitHub");

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-ink/75 p-3 sm:p-6 backdrop-blur-md"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 18 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 18 }}
            transition={{ type: "spring", damping: 28, stiffness: 320 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/25 bg-white shadow-2xl"
          >
            {/* Top bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-cloud/70 px-5 py-3.5 backdrop-blur">
              <div className="flex items-center gap-2.5">
                <span className="grid h-8 w-8 place-items-center rounded-xl bg-royal/10 text-royal">
                  <FileText size={16} />
                </span>
                <div>
                  <p className="font-display text-sm font-bold text-ink leading-tight">
                    {profile.name} — Résumé
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-smoke">
                    QA &amp; Test Automation · Full-Stack Development
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3.5 py-1.5 text-xs font-semibold text-smoke transition-colors hover:border-royal/40 hover:text-royal"
                >
                  <ExternalLink size={13} />
                  Open PDF
                </a>
                <a
                  href={profile.resumeUrl}
                  download={profile.resumeFileName}
                  className="inline-flex items-center gap-1.5 rounded-full bg-royal px-4 py-1.5 text-xs font-semibold text-white shadow-sm shadow-royal/25 transition-colors hover:bg-royal-deep"
                >
                  <Download size={13} />
                  Download PDF
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume modal"
                  title="Close (Esc)"
                  className="grid h-8 w-8 place-items-center rounded-full bg-white text-smoke border border-line transition-colors hover:bg-line/50 hover:text-ink cursor-pointer"
                >
                  <X size={15} />
                </button>
              </div>
            </div>

            {/* Scrollable resume sheet */}
            <div className="overflow-y-auto px-6 py-7 sm:px-10 sm:py-9 space-y-7 text-ink">
              {/* Document Header */}
              <div className="border-b border-line pb-6 text-center">
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight uppercase">
                  {profile.name}
                </h2>
                <p className="mt-1.5 text-sm font-semibold text-royal">
                  Software Engineering Student | QA &amp; Test Automation | Full-Stack Development
                </p>
                <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-xs text-smoke">
                  <span className="inline-flex items-center gap-1">
                    <MapPin size={12} className="text-royal" />
                    {profile.location}
                  </span>
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-1 hover:text-royal transition-colors"
                  >
                    <Mail size={12} className="text-royal" />
                    {profile.email}
                  </a>
                  {linkedin && (
                    <a
                      href={linkedin.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-royal transition-colors"
                    >
                      <LinkedinIcon size={12} />
                      {linkedin.handle}
                    </a>
                  )}
                  {github && (
                    <a
                      href={github.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-royal transition-colors"
                    >
                      <GithubIcon size={12} />
                      {github.handle}
                    </a>
                  )}
                </div>
              </div>

              {/* Profile */}
              <div>
                <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-royal border-b border-line pb-1.5 mb-3">
                  Profile
                </h3>
                <p className="text-sm leading-relaxed text-smoke">{about.paragraphs.join(" ")}</p>
              </div>

              {/* Education */}
              <div>
                <h3 className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-royal border-b border-line pb-1.5 mb-3">
                  <GraduationCap size={14} /> Education
                </h3>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-display text-base font-bold text-ink">
                    {education[0].institution}
                  </p>
                  <span className="rounded-full bg-royal/10 px-3 py-0.5 font-mono text-[11px] font-bold text-royal">
                    CGPA: {education[0].grade}
                  </span>
                </div>
                <p className="mt-0.5 text-sm font-medium text-ink/90">
                  {education[0].degree} | {education[0].period}
                </p>
                <p className="mt-2 text-sm text-ink">
                  <span className="font-semibold">Undergraduate Thesis:</span> “An AI-Based Approach for Software
                  Defect Prediction Using Ensemble Machine Learning Models”
                </p>
                <ul className="mt-1.5 list-disc pl-5 space-y-1 text-sm text-smoke">
                  <li>
                    Trained and compared Random Forest, XGBoost, and Gradient Boosting classifiers using the NASA
                    PROMISE dataset.
                  </li>
                  <li>
                    Evaluated model performance using Accuracy, F1-score, and AUC-ROC, with SHAP-based feature
                    importance for model interpretation.
                  </li>
                </ul>
              </div>

              {/* Leadership & Involvement */}
              <div>
                <h3 className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-royal border-b border-line pb-1.5 mb-3">
                  <Users size={14} /> Leadership &amp; Involvement
                </h3>
                <p className="text-sm font-bold text-ink">
                  {experience[0].org} — <span className="font-semibold text-royal">{experience[0].role}</span>
                </p>
                <ul className="mt-1.5 list-disc pl-5 space-y-1 text-sm text-smoke">
                  {experience[0].points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>

              {/* Technical Skills */}
              <div>
                <h3 className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-royal border-b border-line pb-1.5 mb-3">
                  <Code2 size={14} /> Technical Skills
                </h3>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {skillGroups.map((g) => (
                    <div key={g.id} className="rounded-xl border border-line bg-cloud/50 px-3.5 py-2.5">
                      <p className="text-xs font-bold text-ink">{g.title}</p>
                      <p className="mt-0.5 text-xs text-smoke">{g.items.join(", ")}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Selected Projects */}
              <div>
                <h3 className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-royal border-b border-line pb-1.5 mb-3">
                  <FolderGit2 size={14} /> Selected Projects
                </h3>
                <div className="space-y-4">
                  {projects.map((p) => (
                    <div key={p.id} className="rounded-xl border border-line/80 bg-white p-4">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="font-display text-sm font-bold text-ink">
                          {p.title} <span className="font-normal text-smoke">— {p.category}</span>
                        </p>
                        <span className="font-mono text-[10px] uppercase tracking-wider text-royal">{p.year}</span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-smoke">{p.description}</p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {p.tags.map((tag) => (
                          <span key={tag} className="rounded-full bg-cloud px-2.5 py-0.5 font-mono text-[10px] text-smoke">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Additional Strengths */}
              <div>
                <h3 className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-royal border-b border-line pb-1.5 mb-3">
                  <CheckCircle2 size={14} /> Additional Strengths
                </h3>
                <ul className="list-disc pl-5 space-y-1 text-sm text-smoke">
                  {additionalStrengths.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
