import { useEffect, useState } from "react";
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
import { profile } from "../data/portfolio";
import { GithubIcon, LinkedinIcon } from "./icons";
import { getLenis } from "../lib/lenis";

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

const resumeProjects = [
  {
    title: "FinTrack",
    subtitle: "Personal Finance Management Web App | Personal Project",
    bullets: [
      "Built a personal finance application supporting income/expense tracking, category budgets, savings monitoring, and interactive spending reports.",
      "Added an AI layer for spending anomaly detection and natural-language queries over financial data.",
      "Used Ollama with a locally running LLM to avoid dependency on paid external AI APIs.",
    ],
  },
  {
    title: "Bug Hunter",
    subtitle: "QA Simulation Game | Personal Project",
    bullets: [
      "Developed a gamified QA training simulator where users test fictional applications and identify hidden bugs across login, e-commerce, banking, and booking scenarios.",
      "Implemented a 100-level progression system across five difficulty bands, with XP, ranks, achievements, and AI-assisted hints.",
      "Designed practical QA activities including bug identification, severity assessment, and reproduction reporting using React 19, TypeScript, Vite, and Tailwind CSS.",
    ],
  },
  {
    title: "Test Automation Suite for Daraz E-Commerce",
    subtitle: "Personal Project",
    bullets: [
      "Developed an automated testing suite using Selenium WebDriver and Python for core e-commerce workflows.",
      "Automated functional scenarios including product search and shopping-related user flows.",
      "Applied browser-based automation, validation, screenshots, and reusable test components to evaluate real-world web application behavior.",
    ],
  },
  {
    title: "VirtualRoom (RoomCraft)",
    subtitle: "3D Room & Furniture Planner | Personal Project",
    bullets: [
      "Developed a browser-based 3D room-design application for arranging furniture in a virtual environment.",
      "Built with React, TypeScript, Three.js/React Three Fiber, and Zustand for state management.",
    ],
  },
  {
    title: "JobHub",
    subtitle: "AI-Powered Smart Placement & Semantic Matching Platform | Group Project | University",
    bullets: [
      "Collaborated in a team of three on a full-stack job placement platform connecting job seekers, recruiters, and administrators, with role-based dashboards, application tracking, and real-time chat and notifications.",
      "Implemented a hybrid AI match-scoring engine combining TF-IDF semantic similarity, skill overlap, experience fit, and geographic proximity, plus a PDF/DOCX resume parser; built with React 19, Vite, Tailwind CSS, FastAPI, SQLAlchemy, and JWT auth.",
    ],
  },
];

const resumeSkills = [
  { label: "Testing & QA", value: "Agile Testing, Manual Testing, Test Case Design, Test Execution, Automation" },
  { label: "Programming", value: "Python, Java, JavaScript, TypeScript, C, OOP" },
  { label: "Web Development", value: "React, Node.js, Express.js, HTML5, CSS3" },
  { label: "Databases", value: "MySQL, Supabase" },
  { label: "Machine Learning", value: "Logistic Regression, Decision Trees, KNN, K-Means Clustering, Random Forest" },
  { label: "Tools", value: "Git, GitHub, Ollama, Selenium, Playwright" },
];

export default function ResumeModal({ open, onClose }: ResumeModalProps) {
  const [viewMode, setViewMode] = useState<"resume" | "pdf">("resume");

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    getLenis()?.stop();
    window.addEventListener("keydown", onKeyDown);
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
          data-lenis-prevent
          className="fixed inset-0 z-[200] flex items-center justify-center bg-slate-950/80 p-3 sm:p-6 backdrop-blur-md"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 18 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 18 }}
            transition={{ type: "spring", damping: 28, stiffness: 320 }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="relative flex h-[92vh] max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/25 dark:border-white/15 bg-surface shadow-2xl"
          >
            {/* Top bar */}
            <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-line bg-cloud/70 px-5 py-3.5 backdrop-blur">
              <div className="flex items-center gap-2.5">
                <span className="grid h-8 w-8 place-items-center rounded-xl bg-royal/10 text-royal">
                  <FileText size={16} />
                </span>
                <div>
                  <p className="font-display text-sm font-bold text-ink leading-tight">
                    {profile.name} — Resume
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-smoke">
                    QA &amp; Test Automation · Full-Stack Development
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {/* View toggle */}
                <div className="inline-flex rounded-full border border-line bg-surface p-0.5 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setViewMode("resume")}
                    className={`rounded-full px-3 py-1 transition-colors cursor-pointer ${
                      viewMode === "resume" ? "bg-ink text-white dark:bg-royal" : "text-smoke hover:text-ink"
                    }`}
                  >
                    Full View
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode("pdf")}
                    className={`rounded-full px-3 py-1 transition-colors cursor-pointer ${
                      viewMode === "pdf" ? "bg-ink text-white dark:bg-royal" : "text-smoke hover:text-ink"
                    }`}
                  >
                    PDF
                  </button>
                </div>

                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-semibold text-smoke transition-colors hover:border-royal/40 hover:text-royal"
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
                  className="grid h-8 w-8 place-items-center rounded-full bg-surface text-smoke border border-line transition-colors hover:bg-line/50 hover:text-ink cursor-pointer"
                >
                  <X size={15} />
                </button>
              </div>
            </div>

            {viewMode === "pdf" ? (
              <div className="flex-1 min-h-0 bg-slate-100" data-lenis-prevent>
                <iframe
                  src={`${profile.resumeUrl}#view=FitH`}
                  title={`${profile.name} Resume PDF`}
                  className="h-full w-full border-0"
                />
              </div>
            ) : (
              /* Scrollable full resume sheet */
              <div
                data-lenis-prevent
                className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-6 py-7 sm:px-10 sm:py-9 space-y-7 text-ink"
              >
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
                      Dhaka, Bangladesh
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
                        linkedin.com/in/saif-al-saad-326864275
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
                        github.com/Saif-AlSaad
                      </a>
                    )}
                  </div>
                </div>

                {/* Profile */}
                <div>
                  <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-royal border-b border-line pb-1.5 mb-3">
                    Profile
                  </h3>
                  <p className="text-sm leading-relaxed text-smoke">
                    Software Engineering undergraduate specializing in Software Quality Assurance &amp; Testing, with
                    hands-on experience in manual testing, test automation, and web development. Built applications and
                    automated test suites using Python, JavaScript/TypeScript, React, Node.js, Selenium WebDriver, and
                    Playwright. Applied machine learning to software defect prediction using the NASA PROMISE dataset.
                    Active in the university QA community as Organizing Secretary of the Software Quality Assurance
                    Club, DIU. Seeking an entry-level QA Engineer, SDET, or Software Quality Engineer role.
                  </p>
                </div>

                {/* Education */}
                <div>
                  <h3 className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-royal border-b border-line pb-1.5 mb-3">
                    <GraduationCap size={14} /> Education
                  </h3>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-display text-base font-bold text-ink">
                      Daffodil International University — Dhaka, Bangladesh
                    </p>
                    <span className="rounded-full bg-royal/10 px-3 py-0.5 font-mono text-[11px] font-bold text-royal">
                      CGPA: 3.81 / 4.00
                    </span>
                  </div>
                  <p className="mt-0.5 text-sm font-medium text-ink/90">
                    B.Sc. in Software Engineering | Major: Software Quality Assurance &amp; Testing | CGPA: 3.81 / 4.00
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
                    Software Quality Assurance Club, Daffodil International University —{" "}
                    <span className="font-semibold text-royal">Organizing Secretary</span>
                  </p>
                  <ul className="mt-1.5 list-disc pl-5 space-y-1 text-sm text-smoke">
                    <li>
                      Support the planning and organization of club activities, workshops, seminars, and QA-related
                      initiatives.
                    </li>
                    <li>
                      Coordinate with members and organizing teams to support successful execution of club programs.
                    </li>
                    <li>
                      Contribute to promoting software quality assurance, testing, and professional development among
                      students.
                    </li>
                  </ul>
                </div>

                {/* Technical Skills */}
                <div>
                  <h3 className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-royal border-b border-line pb-1.5 mb-3">
                    <Code2 size={14} /> Technical Skills
                  </h3>
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {resumeSkills.map((skill) => (
                      <div key={skill.label} className="rounded-xl border border-line bg-cloud/50 px-3.5 py-2.5">
                        <p className="text-xs font-bold text-ink">{skill.label}</p>
                        <p className="mt-0.5 text-xs text-smoke">{skill.value}</p>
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
                    {resumeProjects.map((project) => (
                      <div key={project.title} className="rounded-xl border border-line/80 bg-cloud/40 p-4">
                        <p className="font-display text-sm font-bold text-ink">
                          {project.title}{" "}
                          <span className="font-normal text-smoke">— {project.subtitle}</span>
                        </p>
                        <ul className="mt-2 list-disc pl-5 space-y-1 text-xs leading-relaxed text-smoke">
                          {project.bullets.map((bullet) => (
                            <li key={bullet}>{bullet}</li>
                          ))}
                        </ul>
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
                    <li>
                      Combines software development knowledge with a QA/testing specialization, providing both developer
                      and tester perspectives.
                    </li>
                    <li>
                      Hands-on interest in test automation, software quality, and applying AI/ML to software engineering
                      problems.
                    </li>
                    <li>
                      Experience documenting academic and personal software projects and coordinating university QA
                      activities.
                    </li>
                  </ul>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
