export const profile = {
  firstName: "SAIF",
  lastName: "AL SAAD",
  name: "Saif Al Saad",
  role: "Software Engineer",
  subRole: "QA & Test Automation · Full-Stack",
  tagline:
    "Software Engineering undergraduate specializing in Software Quality Assurance & Testing, test automation, and full-stack web development — seeking an entry-level QA Engineer, SDET, or Software Quality Engineer role.",
  location: "Dhaka, Bangladesh",
  timezone: "Asia/Dhaka",
  email: "alsaad15062002@gmail.com",
  availability: "Open to QA / SDET & SWE roles",
  resumeUrl: "./Saif_Al_Saad_Resume.pdf",
  resumeFileName: "Saif_Al_Saad_Resume.pdf",
  socials: [
    { label: "GitHub", handle: "@Saif-AlSaad", href: "https://github.com/Saif-AlSaad" },
    {
      label: "LinkedIn",
      handle: "in/saif-al-saad-326864275",
      href: "https://www.linkedin.com/in/saif-al-saad-326864275",
    },
    { label: "Email", handle: "alsaad15062002@gmail.com", href: "mailto:alsaad15062002@gmail.com" },
  ],
};

export const navLinks = [
  { label: "About", href: "#about", index: "01" },
  { label: "Arsenal", href: "#arsenal", index: "02" },
  { label: "Work", href: "#work", index: "03" },
  { label: "Journey", href: "#journey", index: "04" },
  { label: "Research", href: "#research", index: "05" },
  { label: "Contact", href: "#contact", index: "06" },
];

export const marqueeWords = [
  "Software Engineering",
  "QA & Test Automation",
  "Full-Stack Development",
  "Selenium & Playwright",
  "Ensemble ML Defect Prediction",
  "Software Quality Assurance",
];

export const about = {
  heading: "Software engineer by training, quality advocate by mindset.",
  paragraphs: [
    "I'm a Software Engineering undergraduate at Daffodil International University specializing in Software Quality Assurance & Testing (CGPA: 3.81 / 4.00), with hands-on experience in manual testing, test automation, and full-stack web development.",
    "I've built full-stack web applications and automated browser test suites using Python, JavaScript/TypeScript, React, Node.js, Selenium WebDriver, and Playwright, and applied machine learning to software defect prediction using the NASA PROMISE dataset.",
    "Active in the university QA community as Organizing Secretary of the Software Quality Assurance Club, DIU, I combine developer and tester perspectives and am seeking an entry-level QA Engineer, SDET, or Software Quality Engineer role.",
  ],
  stats: [
    { value: 3, suffix: ".81", label: "CGPA out of 4.00" },
    { value: 5, suffix: "+", label: "Selected projects" },
    { value: 100, suffix: "", label: "QA simulator levels" },
    { value: 6, suffix: "", label: "Technical skill domains" },
  ],
  recognition: [
    { title: "B.Sc. in Software Engineering", detail: "Daffodil International University · Major: SQA & Testing" },
    { title: "Academic Standing", detail: "CGPA: 3.81 / 4.00 · Dhaka, Bangladesh" },
    { title: "Organizing Secretary", detail: "Software Quality Assurance Club, DIU" },
    { title: "Undergraduate Thesis", detail: "AI-Based Defect Prediction (NASA PROMISE)" },
  ],
};

export interface SkillGroup {
  id: string;
  index: string;
  title: string;
  blurb: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: "qa",
    index: "01",
    title: "Testing & QA",
    blurb: "Verification, coverage & quality gates.",
    items: ["Agile Testing", "Manual Testing", "Test Case Design", "Test Execution", "Automation"],
  },
  {
    id: "languages",
    index: "02",
    title: "Programming",
    blurb: "Core languages & object-oriented design.",
    items: ["Python", "Java", "JavaScript", "TypeScript", "C", "OOP"],
  },
  {
    id: "web",
    index: "03",
    title: "Web Development",
    blurb: "Responsive interfaces & backend APIs.",
    items: ["React", "Node.js", "Express.js", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    id: "databases",
    index: "04",
    title: "Databases",
    blurb: "Relational schemas & managed backends.",
    items: ["MySQL", "Supabase"],
  },
  {
    id: "ml",
    index: "05",
    title: "Machine Learning",
    blurb: "Supervised & ensemble defect modeling.",
    items: ["Logistic Regression", "Decision Trees", "KNN", "K-Means Clustering", "Random Forest", "XGBoost"],
  },
  {
    id: "tools",
    index: "06",
    title: "Tools & Automation",
    blurb: "Browser testing, Git & local LLMs.",
    items: ["Git", "GitHub", "Ollama", "Selenium", "Playwright"],
  },
];

export const tickerSkills = [
  "Selenium WebDriver",
  "Playwright",
  "Python",
  "TypeScript",
  "React",
  "Node.js",
  "Express.js",
  "MySQL",
  "Supabase",
  "Ollama",
  "Three.js",
  "FastAPI",
  "Random Forest",
  "XGBoost",
  "GitHub",
  "Tailwind CSS",
];

export const exploringNow = ["Playwright", "SHAP Explainability", "Local LLMs (Ollama)", "Ensemble ML"];

export interface Project {
  id: string;
  index: string;
  title: string;
  category: string;
  year: string;
  description: string;
  tags: string[];
  metrics: string[];
  image: string;
  link: string;
  repo: string;
}

export const trustedBy = [
  "Daffodil International University",
  "Software Quality Assurance Club (DIU)",
  "Selenium WebDriver",
  "Playwright",
  "React & TypeScript",
  "NASA PROMISE Dataset",
  "Ollama Local LLMs",
];

export const topSkills = [
  { name: "Testing & QA Automation", level: 92 },
  { name: "React · TypeScript · Tailwind CSS", level: 90 },
  { name: "Python · Selenium · Playwright", level: 88 },
  { name: "Node.js · Express.js · FastAPI", level: 84 },
  { name: "ML Defect Prediction · SHAP", level: 82 },
  { name: "MySQL · Supabase", level: 80 },
];

export const projects: Project[] = [
  {
    id: "fintrack",
    index: "01",
    title: "FinTrack",
    category: "Personal Finance Management Web App",
    year: "Personal",
    description:
      "Built a personal finance application supporting income/expense tracking, category budgets, savings monitoring, and interactive spending reports. Added an AI layer for spending anomaly detection and natural-language queries powered by a local LLM via Ollama.",
    tags: ["JavaScript", "Ollama (Local LLM)", "HTML5", "CSS3", "Chart.js"],
    metrics: ["Anomaly Detection", "NL Finance Queries", "Local Ollama LLM"],
    image: "./images/project-fintrack.png",
    link: "https://saif-alsaad.github.io/FinTrack/",
    repo: "https://github.com/Saif-AlSaad/FinTrack",
  },
  {
    id: "virtual-room",
    index: "02",
    title: "VirtualRoom (RoomCraft)",
    category: "3D Room & Furniture Planner",
    year: "Personal",
    description:
      "Developed a browser-based 3D room-design application for arranging furniture in a virtual environment. Built with React, TypeScript, Three.js / React Three Fiber, and Zustand for state management with real-time 60 FPS WebGL rendering.",
    tags: ["React", "TypeScript", "Three.js", "React Three Fiber", "Zustand"],
    metrics: ["60 FPS WebGL", "44 Procedural Models", "126 Unit Tests"],
    image: "./images/project-virtualroom.jpg",
    link: "https://saif-alsaad.github.io/VirtualRoom/",
    repo: "https://github.com/Saif-AlSaad/VirtualRoom",
  },
  {
    id: "bug-hunter",
    index: "03",
    title: "Bug Hunter",
    category: "QA Simulation Game",
    year: "Personal",
    description:
      "Gamified QA training simulator where users test fictional applications and identify hidden bugs across login, e-commerce, banking, and booking scenarios — featuring a 100-level progression system across five difficulty bands with XP, ranks, achievements, and AI-assisted hints.",
    tags: ["React 19", "TypeScript", "Vite", "Tailwind CSS"],
    metrics: ["100 Progression Levels", "Bug & Severity Triage", "AI-Assisted Hints"],
    image: "./images/project-bug-hunter.jpg",
    link: "https://github.com/Saif-AlSaad",
    repo: "https://github.com/Saif-AlSaad",
  },
  {
    id: "daraz-automation",
    index: "04",
    title: "Daraz E-Commerce Test Suite",
    category: "Selenium & Pytest Framework",
    year: "Personal",
    description:
      "Selenium WebDriver & Python test automation framework for Daraz Bangladesh built with Pytest and the Page Object Model (POM). Automates login, product search, price verification, cart workflows, negative scenarios, HTML reports, logging, and automated screenshots.",
    tags: ["Python", "Selenium WebDriver", "Pytest", "Page Object Model", "HTML Reports"],
    metrics: ["Page Object Model", "9 Test Modules", "HTML & Screenshots"],
    image: "./images/project-daraz-automation.png",
    link: "https://github.com/Saif-AlSaad/Test-Automation-Daraz-",
    repo: "https://github.com/Saif-AlSaad/Test-Automation-Daraz-",
  },
  {
    id: "jobhub",
    index: "05",
    title: "JobHub",
    category: "AI-Powered Smart Placement Platform",
    year: "Group · University",
    description:
      "Collaborated in a team of three on a full-stack job placement platform connecting job seekers, recruiters, and admins with role-based dashboards, real-time chat, PDF/DOCX resume parsing, and a hybrid AI match-scoring engine combining TF-IDF similarity, skill overlap, experience fit, and proximity.",
    tags: ["React 19", "FastAPI", "SQLAlchemy", "JWT Auth", "Tailwind CSS"],
    metrics: ["Hybrid AI Match Engine", "PDF/DOCX Parser", "Real-Time Chat"],
    image: "./images/project-jobhub.jpg",
    link: "https://github.com/Saif-AlSaad",
    repo: "https://github.com/Saif-AlSaad",
  },
];

export interface TimelineItem {
  index: string;
  role: string;
  org: string;
  location: string;
  period: string;
  points: string[];
  tags: string[];
}

export const experience: TimelineItem[] = [
  {
    index: "01",
    role: "Organizing Secretary",
    org: "Software Quality Assurance Club, Daffodil International University",
    location: "Dhaka, Bangladesh",
    period: "Leadership & Involvement",
    points: [
      "Support the planning and organization of club activities, workshops, seminars, and QA-related initiatives.",
      "Coordinate with members and organizing teams to support successful execution of club programs.",
      "Contribute to promoting software quality assurance, testing, and professional development among students.",
    ],
    tags: ["SQA Community", "Event Coordination", "Workshops & Seminars"],
  },
  {
    index: "02",
    role: "Undergraduate Thesis Researcher",
    org: "Daffodil International University",
    location: "Dhaka, Bangladesh",
    period: "Undergraduate Thesis",
    points: [
      "Researching “An AI-Based Approach for Software Defect Prediction Using Ensemble Machine Learning Models”.",
      "Trained and compared Random Forest, XGBoost, and Gradient Boosting classifiers using the NASA PROMISE dataset.",
      "Evaluated model performance using Accuracy, F1-score, and AUC-ROC, with SHAP-based feature importance for model interpretation.",
    ],
    tags: ["Random Forest", "XGBoost", "Gradient Boosting", "SHAP", "NASA PROMISE"],
  },
  {
    index: "03",
    role: "QA Automation & Full-Stack Developer",
    org: "Personal & Academic Software Projects",
    location: "Dhaka, Bangladesh",
    period: "Projects & Practice",
    points: [
      "Combines software development knowledge with a QA/testing specialization, providing both developer and tester perspectives.",
      "Built automated Selenium WebDriver suites, a 100-level gamified QA simulator (Bug Hunter), and full-stack web apps with local Ollama LLMs and FastAPI.",
      "Documented academic and personal software projects with structured test cases, bug severity assessment, and reproduction reporting.",
    ],
    tags: ["Selenium", "Playwright", "React", "TypeScript", "Python", "Node.js"],
  },
];

export interface EducationItem {
  index: string;
  degree: string;
  institution: string;
  period: string;
  grade: string;
  gradeLabel: string;
  points: string[];
  coursework: string[];
}

export const education: EducationItem[] = [
  {
    index: "01",
    degree: "B.Sc. in Software Engineering",
    institution: "Daffodil International University — Dhaka, Bangladesh",
    period: "Major: Software Quality Assurance & Testing",
    grade: "3.81 / 4.00",
    gradeLabel: "CGPA",
    points: [
      "Specializing in Software Quality Assurance & Testing with strong academic standing (CGPA 3.81 / 4.00).",
      "Undergraduate Thesis: “An AI-Based Approach for Software Defect Prediction Using Ensemble Machine Learning Models”.",
      "Active in the university QA community as Organizing Secretary of the Software Quality Assurance Club, DIU.",
    ],
    coursework: [
      "Software Quality Assurance",
      "Manual & Automated Testing",
      "Test Case Design",
      "Data Structures & OOP",
      "Web Development",
      "Database Systems",
      "Machine Learning",
    ],
  },
  {
    index: "02",
    degree: "Additional Strengths & Engineering Mindset",
    institution: "Developer + Tester Perspective",
    period: "QA Engineer · SDET · Software Quality Engineer",
    grade: "QA + SWE",
    gradeLabel: "Dual Focus",
    points: [
      "Combines software development knowledge with a QA/testing specialization, providing both developer and tester perspectives.",
      "Hands-on interest in test automation, software quality, and applying AI/ML to software engineering problems.",
      "Experience documenting academic and personal software projects and coordinating university QA activities.",
    ],
    coursework: [
      "Agile Testing",
      "Test Execution",
      "Bug Reproduction",
      "Severity Assessment",
      "Browser Automation",
    ],
  },
];

export const thesis = {
  title: "An AI-Based Approach for Software Defect Prediction Using Ensemble Machine Learning Models",
  problemStatement:
    "Software defects discovered late in the development lifecycle are significantly more expensive to fix than those caught early. Traditional testing approaches often rely on uniform test coverage across all modules, which is inefficient when testing resources are limited — testers can't manually inspect every module with equal depth. Existing defect prediction models often rely on single classifiers (e.g., a single Naive Bayes or Decision Tree), which can suffer from high variance, overfitting, or poor generalization across different software metrics. There is a need for a more robust, accurate, and interpretable defect prediction model that helps testers prioritize testing effort toward defect-prone modules before testing begins, thereby improving efficiency and reducing cost.",
  objectives: [
    "To build an AI-based defect prediction model using ensemble machine learning techniques (Random Forest, XGBoost, Gradient Boosting)",
    "Comparing ensemble model performance against traditional single classifiers (Naive Bayes, SVM, Logistic Regression)",
    "To identify which software metrics (e.g., cyclomatic complexity, lines of code, coupling) are most predictive of defects using explainability techniques (SHAP)",
    "To evaluate model performance using standard metrics (Accuracy, Precision, Recall, F1-score, AUC-ROC)",
  ],
  researchQuestions: [
    {
      id: "RQ1",
      question: "Do ensemble learning models outperform single classifiers in software defect prediction?",
    },
    {
      id: "RQ2",
      question: "Which code/software metrics contribute most significantly to defect prediction accuracy?",
    },
    {
      id: "RQ3",
      question: "How well does the model generalize across different NASA PROMISE project datasets (cross-project prediction)?",
    },
  ],
  scope: {
    inScope: [
      "Static code metrics-based defect prediction using the NASA PROMISE datasets (CM1, KC1, PC1, JM1)",
      "Binary classification (defective vs. non-defective)",
      "Ensemble vs. single classifier comparison",
      "Explainability analysis",
    ],
    outOfScope: [
      "Real-time defect prediction in live CI/CD pipelines",
      "Deep learning / LLM-based source code analysis",
      "Dynamic / runtime testing data",
      "Proprietary / private codebases",
    ],
  },
  methodology: [
    {
      step: "01",
      title: "Data Collection",
      detail: "Obtain CM1, KC1, PC1, JM1 datasets from the NASA PROMISE repository.",
    },
    {
      step: "02",
      title: "Data Preprocessing",
      detail: "Handle missing values, class imbalance (SMOTE if needed), normalization/standardization.",
    },
    {
      step: "03",
      title: "Feature Selection",
      detail: "Correlation analysis and/or PCA to reduce redundant metrics.",
    },
    {
      step: "04",
      title: "Model Training",
      detail:
        "Train ensemble models (Random Forest, XGBoost, Gradient Boosting) and baseline single classifiers, using Weka/Orange (GUI-based) or Google Colab.",
    },
    {
      step: "05",
      title: "Hyperparameter Tuning",
      detail: "Grid search / cross-validation to optimize each model.",
    },
    {
      step: "06",
      title: "Evaluation",
      detail:
        "Compare models using Accuracy, Precision, Recall, F1-score, AUC-ROC; statistical significance testing (e.g., Wilcoxon test) between models.",
    },
    {
      step: "07",
      title: "Explainability Analysis",
      detail: "Apply SHAP to identify top predictive features and interpret model decisions.",
    },
    {
      step: "08",
      title: "Cross-Project Validation",
      detail: "Test whether a model trained on one project (e.g., KC1) generalizes to another (e.g., PC1).",
    },
  ],
  expectedOutcome:
    "A validated ensemble-based defect prediction model that outperforms traditional single classifiers, along with insights into which software metrics most strongly indicate defect-proneness — giving testers a practical, data-driven tool for prioritizing test effort.",
  datasets: ["CM1", "KC1", "PC1", "JM1"],
  ensembleModels: ["Random Forest", "XGBoost", "Gradient Boosting"],
  singleClassifiers: ["Naive Bayes", "SVM", "Logistic Regression"],
  metrics: ["Accuracy", "Precision", "Recall", "F1-score", "AUC-ROC", "Wilcoxon Test"],
};

export const additionalStrengths = [
  "Combines software development knowledge with a QA/testing specialization, providing both developer and tester perspectives.",
  "Hands-on interest in test automation, software quality, and applying AI/ML to software engineering problems.",
  "Experience documenting academic and personal software projects and coordinating university QA activities.",
];

export interface GameItem {
  id: string;
  title: string;
  genre: string;
  tagline: string;
  description: string;
  tags: string[];
  highlight: string;
  image: string;
  /** Add playable game URL here whenever ready */
  gameUrl: string;
}

export const games: GameItem[] = [
  {
    id: "seadrift",
    title: "SeaDrift",
    genre: "3D Atmospheric Voyage",
    tagline: "Sail the dusk sea, gather light before the lamp goes out.",
    description:
      "A quiet, atmospheric 3D voyage across twilight waters where you guide a lantern-lit vessel, collect luminous wisps, and outlast the endless dusk sea.",
    tags: ["Three.js", "WebGL 2.0", "React 19", "TypeScript"],
    highlight: "Built for fun · 3D Voyage",
    image: "./images/project-seadrift.jpg",
    gameUrl: "",
  },
  {
    id: "wall-rush",
    title: "WallRush",
    genre: "Tactical Board Game",
    tagline: "Outsmart your rival across a 9×9 wall-maze duel.",
    description:
      "A tactile two-player abstract strategy board game — race your pawn across the 9×9 grid while placing horizontal and vertical walls to block your opponent and defend your shortest path.",
    tags: ["Strategy Board", "AI Opponent", "Pathfinding"],
    highlight: "Built for fun · Strategy Duel",
    image: "./images/project-wall-rush.jpg",
    gameUrl: "https://wall-rush-lilac.vercel.app/",
  },
  {
    id: "mistwood",
    title: "MistWood",
    genre: "Endless Forest Runner",
    tagline: "Outrun the encroaching mist and attune with forest spirits.",
    description:
      "A high-speed 2D endless woodland runner where wild spirits sprint through ancient paths, leap weathered boulders, slip under thorny canopies, and gather forest wisps.",
    tags: ["React 19", "TypeScript", "Tailwind CSS", "2D Runner"],
    highlight: "Built for fun · Endless Run",
    image: "./images/project-mistwood.jpg",
    gameUrl: "",
  },
];
