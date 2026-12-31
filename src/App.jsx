import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Award,
  Braces,
  Check,
  ChevronDown,
  ChevronUp,
  Cloud,
  Code2,
  Database,
  Download,
  ExternalLink,
  FileText,
  Github,
  GraduationCap,
  Heart,
  Layers3,
  Mail,
  Menu,
  Monitor,
  Phone,
  Play,
  Send,
  Sparkles,
  Terminal,
  X,
} from "lucide-react";
import ScrollProgress from "./components/ScrollProgress.jsx";
import IntroductionButton from "./components/IntroductionButton.jsx";
import {
  DraggableDeskBoard,
  GuidedTourBar,
  InteractiveSkillsHub,
  ResumeModal,
  TOUR_STOPS,
} from "./components/InteractiveDeskWidgets.jsx";
import { validateContactMessage } from "../shared/contact-validation.js";

const WorkstationScene = lazy(() => import("./components/WorkstationScene.jsx"));
const SkillsScene = lazy(() => import("./components/SkillsScene.jsx"));

const navLinks = [
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Experience", "#experience"],
  ["Contact", "#contact"],
];

const skills = {
  "Core skills": ["Python", "SQL", "Flutter", "Firebase"],
  "Web development": ["HTML", "CSS", "JavaScript", "React"],
  "Cloud · beginner": ["AWS", "Lambda", "API Gateway", "DynamoDB", "S3", "IAM", "CloudWatch", "EC2", "CloudFront"],
  "Tools": ["Git", "GitHub"],
};

const projects = [
  {
    index: "01",
    category: "CLOUD · FULL STACK",
    title: "Cloud Storage System",
    description: "A user-owned cloud file system with authenticated access, encrypted uploads, and flexible sharing.",
    details: [
      "Firebase Authentication verifies client-issued ID tokens; Firestore stores file, folder, and sharing metadata.",
      "Cloudinary stores file content; uploads use server-side AES-256-GCM encryption.",
      "File and folder organization, access-controlled shares, public links, and trash/restore flows.",
    ],
    stack: ["Firebase Auth", "Firestore", "Cloudinary", "AES-256-GCM"],
    href: "https://github.com/192372163/cloud-storage-system",
    action: "View repository",
    icon: Cloud,
    visual: "cloud",
  },
  {
    index: "02",
    category: "DATA · MACHINE LEARNING",
    title: "Adaptive BI",
    subtitle: "Healthcare Data Warehousing & Predictive Analytics",
    description: "A full-stack healthcare analytics platform designed around multidimensional exploration and predictive insights.",
    details: [
      "Kimball star schema with one fact table and five dimensions over 17,000+ billing transactions.",
      "FastAPI and SQLAlchemy backend with JWT role-based access for Admin, Analyst, and Patient; SQLite chosen for portability.",
      "Decision Tree, K-Means, and Apriori models; React 18 dashboards, a Three.js OLAP cube, ReactFlow schema viewer, and Recharts.",
    ],
    stack: ["FastAPI", "React 18", "Three.js", "SQLAlchemy", "SQLite"],
    href: null,
    action: null,
    icon: Database,
    visual: "cube",
  },
];

const timeline = [
  {
    year: "2023 — 2027",
    title: "B.Tech · Computer Science & Engineering",
    place: "Saveetha School of Engineering",
    detail: "CGPA 8.46 / 10",
  },
  {
    year: "Class 12",
    title: "Higher Secondary",
    place: "Prathiba Junior College",
    detail: "Score 9.14 / 10",
  },
  {
    year: "Class 10",
    title: "Secondary School",
    place: "Viswabharathi High School",
    detail: "Score 10 / 10",
  },
];

const certifications = [
  "Oracle Certified Java Programmer",
  "Oracle Certified Database Management Systems",
];

function hasWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

function useSimpleGraphics() {
  const [simple] = useState(() => {
    const memory = navigator.deviceMemory;
    const cores = navigator.hardwareConcurrency;
    const saveData = navigator.connection?.saveData;
    return !hasWebGL() || saveData === true || (memory && memory <= 2) || (cores && cores <= 2);
  });

  return simple;
}

function GlowLines({ className = "" }) {
  return (
    <svg className={`glow-lines ${className}`} viewBox="0 0 900 620" fill="none" aria-hidden="true">
      <path d="M-120 470C150 110 424 108 700 470s548 360 824 0" />
      <path d="M-145 508C140 128 430 128 716 508s574 380 861 0" />
      <path d="M-175 546C128 145 435 145 740 546s610 401 915 0" />
      <path d="M-200 584C108 163 440 163 747 584s638 421 946 0" />
    </svg>
  );
}

function ButtonLink({ href, children, secondary = false, download = false }) {
  return (
    <a className={`button ${secondary ? "button-secondary" : "button-primary"}`} href={href} download={download || undefined}>
      {children}
    </a>
  );
}

function SectionHeading({ number, eyebrow, title, aside }) {
  return (
    <div className="section-heading">
      <div>
        <div className="section-eyebrow"><span>{number}</span><i />{eyebrow}</div>
        <h2>{title}</h2>
      </div>
      {aside && <p className="section-aside">{aside}</p>}
    </div>
  );
}

function revealTransition(reducedMotion, duration, delay = 0) {
  return { duration: reducedMotion ? 0 : duration, delay: reducedMotion ? 0 : delay };
}

function DeviceFallback() {
  return (
    <div className="scene-fallback" role="group" aria-label="Illustration of a developer workstation">
      <div className="fallback-glow" />
      <div className="fallback-monitor"><div className="fallback-code"><i /><i /><i /><i /><i /><i /></div></div>
      <div className="fallback-stand" />
      <div className="fallback-chair" />
      <div className="fallback-legs" aria-hidden="true"><i /><i /></div>
      <img className="fallback-avatar" src={`${import.meta.env.BASE_URL}chandra-portrait.png`} alt="Chandra Shekhar seated at the workstation" />
      <div className="fallback-speech">
        <span>I’m Chandra Shekhar</span>
        <IntroductionButton className="fallback-speech-button" />
      </div>
      <div className="fallback-desk" />
      <div className="fallback-pc"><i /><i /></div>
      <div className="fallback-keyboard" />
      <div className="fallback-tags"><span>PYTHON · SQL · FLUTTER · FIREBASE</span><span>CLOUD STORAGE · ADAPTIVE BI</span><span>100+ SQL · 120+ DSA</span></div>
      <span className="fallback-caption"><Monitor size={14} /> A little less motion, same big ideas.</span>
    </div>
  );
}

function SceneLoader() {
  return (
    <div className="scene-loader" role="status" aria-live="polite">
      <span className="loader-ring" />
      <span>Preparing the 3D scene</span>
      <span className="loader-progress" role="progressbar" aria-label="Loading 3D scene" />
    </div>
  );
}

function DeferredSkillsScene({ onFocus, reducedMotion }) {
  const containerRef = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;
    if (!("IntersectionObserver" in window)) {
      setReady(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setReady(true);
          observer.disconnect();
        }
      },
      { rootMargin: "160px" },
    );
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="skills-canvas-slot" ref={containerRef}>
      {ready ? <Suspense fallback={<SceneLoader />}><SkillsScene onFocus={onFocus} reducedMotion={reducedMotion} /></Suspense> : <SceneLoader />}
    </div>
  );
}

function Header({ onStartTour, onOpenResume }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="header-left">
        <a className="brand" href="#home" aria-label="SomiReddy Chandra Shekhar Reddy — home">
          <span className="brand-mark">S<span>.</span></span>
          <span className="brand-name">SOMI<span>REDDY</span></span>
        </a>
        <button type="button" className="tour-pill-btn" onClick={onStartTour}>
          <Play size={12} /> Tour
        </button>
      </div>
      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X size={20} /> : <Menu size={20} />}
      </button>
      <nav id="primary-navigation" className={menuOpen ? "primary-nav is-open" : "primary-nav"} aria-label="Primary navigation">
        {navLinks.map(([label, href]) => (
          <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
        ))}
        <button type="button" className="nav-resume-btn" onClick={() => { setMenuOpen(false); onOpenResume(); }}>
          <FileText size={13} /> Résumé
        </button>
        <a className="nav-contact" href="#contact" onClick={() => setMenuOpen(false)}>Let’s talk <ArrowUpRight size={14} /></a>
      </nav>
    </header>
  );
}

function Hero({ simpleGraphics, reducedMotion, onOpenResume }) {
  return (
    <section className="hero section-shell" id="home" aria-labelledby="hero-title">
      <GlowLines className="hero-lines" />
      <div className="hero-copy">
        <motion.div
          className="availability"
          initial={reducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={revealTransition(reducedMotion, 0.65)}
        >
          <span className="availability-dot" /> OPEN TO OPPORTUNITIES · CLASS OF 2027
        </motion.div>
        <motion.p className="hero-greeting" initial={reducedMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={revealTransition(reducedMotion, 0.3, 0.12)}>
          Hi, I’m
        </motion.p>
        <motion.h1
          id="hero-title"
          initial={reducedMotion ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={revealTransition(reducedMotion, 0.75, 0.2)}
        >
          <span className="gradient-name">SomiReddy<br />Chandra Shekhar<br className="name-break" /> Reddy</span>
        </motion.h1>
        <motion.p className="hero-role" initial={reducedMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={revealTransition(reducedMotion, 0.3, 0.38)}>
          Aspiring Full-Stack &amp; Cloud Developer
        </motion.p>
        <motion.p className="hero-intro" initial={reducedMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={revealTransition(reducedMotion, 0.3, 0.48)}>
          Turning curiosity into useful experiences — from cloud-powered applications to thoughtful web interfaces and data-driven insights.
        </motion.p>
        <motion.div className="hero-actions" initial={reducedMotion ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={revealTransition(reducedMotion, 0.3, 0.6)}>
          <ButtonLink href="#projects">See my work <ArrowDownRight size={16} /></ButtonLink>
          <button type="button" className="button button-secondary" onClick={onOpenResume}>
            <FileText size={15} /> Open my résumé
          </button>
          <ButtonLink href={`${import.meta.env.BASE_URL}resume.pdf`} secondary download>Download <Download size={14} /></ButtonLink>
        </motion.div>
        <div className="hero-socials">
          <a href="https://github.com/192372163/cloud-storage-system" target="_blank" rel="noreferrer" aria-label="Cloud Storage System on GitHub"><Github size={17} /> <span>GitHub</span></a>
          <a href="mailto:chandrareddy9545@gmail.com"><Mail size={16} /> <span>Email me</span></a>
        </div>
      </div>
      <motion.div
        className="hero-scene-wrap"
        initial={reducedMotion ? false : { opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={revealTransition(reducedMotion, 0.9, 0.25)}
      >
        <div className="scene-topline"><span><i /> LIVE STUDIO · CLICK LAMP TO TOGGLE</span><span>DRAG TO EXPLORE <ArrowDown size={13} /></span></div>
        <div className={`scene-frame ${simpleGraphics ? "scene-simple" : ""}`}>
          {simpleGraphics ? <DeviceFallback /> : <Suspense fallback={<SceneLoader />}><WorkstationScene reducedMotion={reducedMotion} /></Suspense>}
        </div>
        <div className="scene-caption"><span>01 — BUILT WITH CURIOSITY</span><span>DESIGN · CODE · REPEAT</span></div>
        <span className="scene-orbit scene-orbit-one" aria-hidden="true" />
        <span className="scene-orbit scene-orbit-two" aria-hidden="true" />
      </motion.div>
      <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a>
    </section>
  );
}

function About({ reducedMotion }) {
  return (
    <section id="about" className="content-section section-shell">
      <SectionHeading number="01" eyebrow="A LITTLE ABOUT ME" title={<>Curious by nature.<br /><span>Builder by choice.</span></>} aside="Computer Science undergraduate · Class of 2027" />
      <div className="about-grid">
        <motion.div
          className="about-copy"
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={revealTransition(reducedMotion, 0.6)}
        >
          <p className="about-lead">Motivated Computer Science undergraduate seeking an entry-level cloud or full-stack developer role.</p>
          <p>Experienced in building serverless applications on AWS and data-driven React dashboards, with a strong foundation in SQL, Python, and problem solving. Eager to learn, contribute to a team, and grow into a skilled cloud engineer.</p>
          <p>Outside the code, I’m drawn to the systems behind everyday products: how data becomes insight, and how a thoughtful interface makes complex technology feel simple.</p>
          <a className="text-link" href="#contact">A project in mind? Let’s talk <ArrowRight size={15} /></a>
        </motion.div>
        <div className="about-cards">
          <div className="about-card"><span className="about-icon"><Cloud size={20} /></span><span className="about-card-label">EXPLORING</span><strong>Cloud &amp; serverless</strong><p>Building with AWS fundamentals and cloud-native ideas.</p></div>
          <div className="about-card"><span className="about-icon"><Braces size={20} /></span><span className="about-card-label">BUILDING</span><strong>Full-stack experiences</strong><p>Connecting dependable APIs to expressive interfaces.</p></div>
          <div className="about-card"><span className="about-icon"><Database size={20} /></span><span className="about-card-label">CURIOUS ABOUT</span><strong>Data &amp; analytics</strong><p>Finding useful patterns with SQL, Python, and visualizations.</p></div>
          <div className="about-card"><span className="about-icon"><Sparkles size={20} /></span><span className="about-card-label">ALWAYS</span><strong>Learning by doing</strong><p>Turning each new challenge into a chance to improve.</p></div>
        </div>
      </div>
    </section>
  );
}

function Skills({ simpleGraphics, reducedMotion }) {
  const [focusedSkill, setFocusedSkill] = useState("");
  return (
    <section id="skills" className="content-section skills-section section-shell">
      <SectionHeading number="02" eyebrow="THE TOOLKIT" title={<>Things I love<br /><span>to work with.</span></>} aside="No scorecards. Just tools, curiosity, and room to grow." />
      <div className="skills-grid">
        <motion.div
          className="skills-orbit-card"
          initial={reducedMotion ? false : { opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={revealTransition(reducedMotion, 0.65)}
        >
          <InteractiveSkillsHub
            skills={skills}
            constellationSlot={(
              <>
                <div className="skills-card-head"><span>THE SKILL CONSTELLATION</span><span className="orbit-live"><i /> INTERACTIVE</span></div>
                {simpleGraphics ? (
                  <div className="skills-fallback" aria-label="Skills constellation">
                    {["Python", "SQL", "Flutter", "Firebase", "React", "AWS"].map((skill) => <span key={skill}>{skill}</span>)}
                  </div>
                ) : <DeferredSkillsScene onFocus={setFocusedSkill} reducedMotion={reducedMotion} />}
                <p className="skills-hover-label" aria-live="polite">{focusedSkill ? `Exploring ${focusedSkill}` : "Hover over a shape to explore"}</p>
              </>
            )}
          />
        </motion.div>
        <div className="skill-groups">
          {Object.entries(skills).map(([group, items], groupIndex) => (
            <motion.div
              className={`skill-group ${groupIndex === 0 ? "skill-group-featured" : ""}`}
              key={group}
              initial={reducedMotion ? false : { opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={revealTransition(reducedMotion, 0.45, groupIndex * 0.08)}
            >
              <h3>{groupIndex === 0 ? <Sparkles size={15} /> : groupIndex === 1 ? <Code2 size={15} /> : <Terminal size={15} />}{group}</h3>
              <div className="skill-pills">{items.map((skill) => <span className={groupIndex === 0 ? "skill-pill skill-pill-featured" : "skill-pill"} key={skill}>{skill}</span>)}</div>
            </motion.div>
          ))}
          <p className="skill-note">AWS fundamentals listed as beginner on my resume.</p>
        </div>
      </div>
    </section>
  );
}

function ProjectVisual({ type }) {
  if (type === "cloud") {
    return (
      <div className="project-visual cloud-visual" aria-hidden="true">
        <div className="visual-grid" />
        <div className="cloud-node node-auth"><Check size={14} /><span>Auth</span></div>
        <div className="cloud-node node-firestore"><Database size={16} /><span>Firestore</span></div>
        <div className="cloud-core"><Cloud size={40} /><i /></div>
        <div className="cloud-node node-encrypt"><Layers3 size={15} /><span>Encrypted</span></div>
        <div className="cloud-node node-storage"><span className="cloudinary-mark">◈</span><span>Cloudinary</span></div>
        <span className="connection-line line-one" /><span className="connection-line line-two" /><span className="connection-line line-three" />
        <span className="visual-index">CLOUD / 01</span>
      </div>
    );
  }
  return (
    <div className="project-visual cube-visual" aria-hidden="true">
      <div className="visual-grid" />
      <div className="cube-grid"><i /><i /><i /><i /><i /><i /><i /><i /></div>
      <div className="cube-label cube-label-top">FACT</div>
      <div className="cube-label cube-label-left">PATIENT</div>
      <div className="cube-label cube-label-right">PAYMENT</div>
      <div className="cube-metric"><span>17,000+</span><small>TRANSACTIONS</small></div>
      <span className="visual-index">HEALTHCARE / 02</span>
    </div>
  );
}

function ProjectCaseCard({ project, index, reducedMotion }) {
  const [expanded, setExpanded] = useState(index === 0);
  const Icon = project.icon;
  const pipeline = project.visual === "cloud"
    ? ["Client Upload", "Firebase Auth", "AES-256-GCM", "Firestore + Cloudinary"]
    : ["17,000+ Txns", "Kimball Schema", "FastAPI + ML", "Three.js OLAP"];

  return (
    <motion.article
      className={`project-card ${index % 2 ? "project-reverse" : ""}`}
      initial={reducedMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={revealTransition(reducedMotion, 0.58)}
    >
      <ProjectVisual type={project.visual} />
      <div className="project-content">
        <div className="project-meta"><span>{project.index} / {project.category}</span><Icon size={17} /></div>
        <h3>{project.title}</h3>
        {project.subtitle && <p className="project-subtitle">{project.subtitle}</p>}
        <p className="project-description">{project.description}</p>
        <div className="project-pipeline" aria-label="Architecture pipeline">
          {pipeline.map((node, idx) => (
            <span key={node} className="pipeline-step">
              {node}
              {idx < pipeline.length - 1 && <i aria-hidden="true">→</i>}
            </span>
          ))}
        </div>
        <button
          type="button"
          className="project-expand-btn"
          aria-expanded={expanded}
          onClick={() => setExpanded((prev) => !prev)}
        >
          {expanded ? <>Hide architecture details <ChevronUp size={15} /></> : <>Show architecture details <ChevronDown size={15} /></>}
        </button>
        {expanded && (
          <motion.ul
            className="project-details"
            initial={reducedMotion ? false : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
          >
            {project.details.map((detail) => <li key={detail}><span />{detail}</li>)}
          </motion.ul>
        )}
        <div className="project-stack">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
        {project.href && <a className="text-link project-link" href={project.href} target="_blank" rel="noreferrer">{project.action} <ExternalLink size={14} /></a>}
        {!project.href && <span className="project-link-unavailable">Project details based on resume · No public repository provided</span>}
      </div>
    </motion.article>
  );
}

function Projects({ reducedMotion }) {
  return (
    <section id="projects" className="content-section projects-section section-shell">
      <SectionHeading number="03" eyebrow="SELECTED WORK" title={<>Ideas, meet<br /><span>implementation.</span></>} aside="A couple of problems I’ve enjoyed taking on." />
      <div className="projects-list">
        {projects.map((project, index) => (
          <ProjectCaseCard key={project.index} project={project} index={index} reducedMotion={reducedMotion} />
        ))}
      </div>
    </section>
  );
}

function Experience({ reducedMotion }) {
  const responsibilities = [
    ["01", "Hosted static content on Amazon S3 and managed access with IAM roles and policies."],
    ["02", "Monitored application activity through CloudWatch logs."],
    ["03", "Connected REST APIs to frontend pages to handle user requests."],
    ["04", "Optimized database queries to improve performance and reduce response time."],
  ];
  return (
    <section id="experience" className="content-section experience-section section-shell">
      <SectionHeading number="04" eyebrow="WHERE I’VE GROWN" title={<>Learning by<br /><span>building for real.</span></>} aside="Professional experience" />
      <motion.article
        className="experience-card"
        initial={reducedMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.18 }}
        transition={revealTransition(reducedMotion, 0.55)}
      >
        <div className="experience-top">
          <div className="experience-symbol"><Code2 size={23} /></div>
          <div><span className="experience-overline">INTERNSHIP</span><h3>Web Developer Intern</h3><p>Ediglobe Online Private Limited</p></div>
          <span className="experience-kind">Professional experience</span>
        </div>
        <div className="experience-divider" />
        <ul className="experience-list">{responsibilities.map(([number, responsibility]) => <li key={number}><span>{number}</span>{responsibility}</li>)}</ul>
        <div className="experience-tools"><span>AWS S3</span><span>IAM</span><span>CloudWatch</span><span>REST APIs</span><span>Database optimization</span></div>
      </motion.article>
    </section>
  );
}

function Education({ reducedMotion }) {
  return (
    <section id="education" className="content-section education-section section-shell">
      <SectionHeading number="05" eyebrow="THE FOUNDATION" title={<>Built on a<br /><span>solid foundation.</span></>} aside="Education &amp; milestones" />
      <div className="education-layout">
        <div className="education-timeline">
          {timeline.map((item, index) => (
            <motion.article
              className="timeline-item"
              key={item.place}
              initial={reducedMotion ? false : { opacity: 0, x: -14 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.26 }}
              transition={revealTransition(reducedMotion, 0.45, index * 0.1)}
            >
              <span className="timeline-dot"><GraduationCap size={15} /></span>
              <div className="timeline-card"><span className="timeline-year">{item.year}</span><h3>{item.title}</h3><p>{item.place}</p><span className="timeline-detail">{item.detail}</span></div>
            </motion.article>
          ))}
        </div>
        <motion.aside
          className="achievement-card"
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={revealTransition(reducedMotion, 0.55)}
        >
          <div className="achievement-icon"><Award size={20} /></div>
          <span className="achievement-overline">SMALL WINS, STEADY PROGRESS</span>
          <div className="leetcode-stats"><div><strong>100<span>+</span></strong><span>SQL problems</span></div><i /><div><strong>120<span>+</span></strong><span>DSA problems</span></div></div>
          <p className="leetcode-source">Solved on LeetCode</p>
          <div className="achievement-rule" />
          <h3>Certifications</h3>
          <ul>{certifications.map((cert) => <li key={cert}><Check size={14} />{cert}</li>)}</ul>
        </motion.aside>
      </div>
    </section>
  );
}

function Contact({ reducedMotion }) {
  const [status, setStatus] = useState({ kind: "idle", message: "" });
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());
    const validationError = validateContactMessage(payload);
    if (validationError) {
      setStatus({ kind: "error", message: validationError });
      return;
    }

    setSubmitting(true);
    setStatus({ kind: "idle", message: "" });
    const openMailtoFallback = () => {
      const subjectText = `[Portfolio] ${payload.subject || "New message"}`;
      const bodyText = `Name: ${payload.name}\nEmail: ${payload.email}\n\n${payload.message}`;
      const mailtoUrl = `mailto:chandrareddy9545@gmail.com?subject=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(bodyText)}`;
      window.location.href = mailtoUrl;
      form.reset();
      setStatus({
        kind: "success",
        message: "Opened your email app to send directly to chandrareddy9545@gmail.com.",
      });
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (response.status === 404 || response.status === 405) {
        openMailtoFallback();
        return;
      }
      let result;
      try {
        result = await response.json();
      } catch {
        openMailtoFallback();
        return;
      }
      if (!response.ok) {
        throw new Error(result.error || "Your message could not be sent. Please try again.");
      }
      form.reset();
      setStatus({ kind: "success", message: "Thanks for reaching out — your message has been sent." });
    } catch (error) {
      setStatus({ kind: "error", message: error instanceof Error ? error.message : "Something went wrong. Please try again." });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="contact" className="content-section contact-section section-shell">
      <GlowLines className="contact-lines" />
      <SectionHeading number="06" eyebrow="LET’S CONNECT" title={<>Have a good<br /><span>one in mind?</span></>} aside="Open to entry-level cloud and full-stack opportunities." />
      <div className="contact-grid">
        <div className="contact-copy">
          <p>I’d love to hear about what you’re building, what you’re learning, or how we might work together. Drop me a note — I’ll get back to you.</p>
          <a className="contact-detail" href="mailto:chandrareddy9545@gmail.com"><span><Mail size={18} /></span><span><small>EMAIL</small><strong>chandrareddy9545@gmail.com</strong></span><ArrowUpRight size={17} /></a>
          <a className="contact-detail" href="tel:+919949881730"><span><Phone size={18} /></span><span><small>PHONE</small><strong>+91 99498 81730</strong></span><ArrowUpRight size={17} /></a>
          <a className="contact-detail" href="https://github.com/192372163/cloud-storage-system" target="_blank" rel="noreferrer"><span><Github size={18} /></span><span><small>GITHUB PROJECT</small><strong>Cloud Storage System</strong></span><ArrowUpRight size={17} /></a>
          <DraggableDeskBoard reducedMotion={reducedMotion} />
        </div>
        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <div className="form-header"><span>START A CONVERSATION</span><span><i /> REPLIES WELCOME</span></div>
          <label htmlFor="contact-name">Your name</label>
          <input id="contact-name" name="name" autoComplete="name" required minLength={2} maxLength={100} placeholder="How should I call you?" />
          <div className="form-row">
            <div><label htmlFor="contact-email">Email address</label><input id="contact-email" type="email" name="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" /></div>
            <div><label htmlFor="contact-subject">Subject</label><input id="contact-subject" name="subject" required minLength={3} maxLength={150} placeholder="What’s on your mind?" /></div>
          </div>
          <label htmlFor="contact-message">Your message</label>
          <textarea id="contact-message" name="message" rows="4" required minLength={10} maxLength={5000} placeholder="A little about what you'd like to chat about..." />
          <div className="form-honeypot" aria-hidden="true"><label htmlFor="contact-website">Leave this field empty</label><input id="contact-website" name="website" tabIndex="-1" autoComplete="off" /></div>
          <div className="form-bottom">
            <p aria-live="polite" className={`form-status ${status.kind === "idle" ? "" : `form-status-${status.kind}`}`}>{status.kind === "success" && <Check size={14} />}{status.message}</p>
            <button className="button button-primary form-submit" type="submit" disabled={submitting}>{submitting ? "Sending…" : "Send message"} <Send size={15} /></button>
          </div>
          <p className="form-privacy">Your details are used only to reply to your message.</p>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer section-shell">
      <a href="#home" className="footer-brand"><span className="brand-mark">S<span>.</span></span><span>MADE WITH CURIOSITY <Heart size={12} /></span></a>
      <p>© {new Date().getFullYear()} SomiReddy Chandra Shekhar Reddy</p>
      <a href="#home" className="back-top">BACK TO TOP <ArrowUpRight size={13} /></a>
    </footer>
  );
}

export default function App() {
  const simpleGraphics = useSimpleGraphics();
  const reducedMotion = useReducedMotion();
  const [resumeOpen, setResumeOpen] = useState(false);
  const [tourActive, setTourActive] = useState(false);
  const [tourStep, setTourStep] = useState(0);

  const goToTourStep = (nextIndex) => {
    if (nextIndex >= TOUR_STOPS.length) {
      setTourActive(false);
      setTourStep(0);
      return;
    }
    setTourStep(nextIndex);
    const target = document.getElementById(TOUR_STOPS[nextIndex].id);
    if (target) {
      target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
    }
  };

  const handleStartTour = () => {
    setTourActive(true);
    goToTourStep(0);
  };

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <ScrollProgress />
      <Header onStartTour={handleStartTour} onOpenResume={() => setResumeOpen(true)} />
      <main id="main">
        <Hero simpleGraphics={simpleGraphics} reducedMotion={reducedMotion} onOpenResume={() => setResumeOpen(true)} />
        <About reducedMotion={reducedMotion} />
        <Skills simpleGraphics={simpleGraphics} reducedMotion={reducedMotion} />
        <Projects reducedMotion={reducedMotion} />
        <Experience reducedMotion={reducedMotion} />
        <Education reducedMotion={reducedMotion} />
        <Contact reducedMotion={reducedMotion} />
      </main>
      <Footer />
      <GuidedTourBar
        active={tourActive}
        step={tourStep}
        onNext={() => goToTourStep(tourStep + 1)}
        onStop={() => setTourActive(false)}
      />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}
