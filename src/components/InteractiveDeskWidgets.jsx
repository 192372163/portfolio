import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Download,
  Gamepad2,
  Github,
  Mail,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Terminal,
  X,
} from "lucide-react";

export function ResumeModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Resume preview" onClick={onClose}>
      <motion.div
        className="resume-modal"
        initial={{ opacity: 0, y: 20, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.24 }}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="resume-modal-bar">
          <div className="resume-modal-title">
            <span className="resume-dot" />
            <strong>SomiReddy-Chandra-Shekhar-Resume.pdf</strong>
          </div>
          <div className="resume-modal-actions">
            <a className="button button-primary resume-dl-btn" href={`${import.meta.env.BASE_URL}resume.pdf`} download>
              <Download size={14} /> Download PDF
            </a>
            <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close resume preview">
              <X size={18} />
            </button>
          </div>
        </div>
        <div className="resume-frame-wrap">
          <iframe
            title="SomiReddy Chandra Shekhar Reddy Resume"
            src={`${import.meta.env.BASE_URL}resume.pdf#view=FitH`}
            className="resume-iframe"
          />
        </div>
      </motion.div>
    </div>
  );
}

const TOUR_STOPS = [
  { id: "home", label: "00 · Studio Desk", note: "Interactive 3D workspace & live introduction" },
  { id: "about", label: "01 · About", note: "CS undergrad · Class of 2027" },
  { id: "skills", label: "02 · Toolkit & Arcade", note: "3D constellation, field notebook & Debug Run" },
  { id: "projects", label: "03 · Case Studies", note: "Cloud Storage System & Adaptive BI pipelines" },
  { id: "experience", label: "04 · Experience", note: "Web Developer Intern at Ediglobe" },
  { id: "education", label: "05 · Foundation", note: "B.Tech CSE · 100+ SQL · 120+ DSA" },
  { id: "contact", label: "06 · Interactive Desk", note: "Draggable desk cards & direct contact" },
];

export function GuidedTourBar({ active, step, onNext, onStop }) {
  if (!active) return null;
  const current = TOUR_STOPS[step] ?? TOUR_STOPS[0];

  return (
    <motion.div
      className="tour-floating-bar"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      role="region"
      aria-label="Guided portfolio tour"
    >
      <span className="tour-pulse" />
      <div className="tour-info">
        <strong>{current.label}</strong>
        <small>{current.note}</small>
      </div>
      <div className="tour-controls">
        <button type="button" className="tour-next-btn" onClick={onNext}>
          {step >= TOUR_STOPS.length - 1 ? "Finish" : "Next"} <ArrowRight size={14} />
        </button>
        <button type="button" className="tour-stop-btn" onClick={onStop} aria-label="Stop guided tour">
          <Pause size={13} /> Stop
        </button>
      </div>
    </motion.div>
  );
}

export { TOUR_STOPS };

export function SkillsNotebook({ skills }) {
  const entries = Object.entries(skills);
  const [page, setPage] = useState(0);

  return (
    <div className="notebook-spread">
      <div className="notebook-page notebook-left">
        <div className="notebook-header">
          <span>FIELD NOTES · 0{page + 1}</span>
          <span>CHANDRA.DEV</span>
        </div>
        <h4>{entries[page][0]}</h4>
        <ul className="notebook-list">
          {entries[page][1].map((item, idx) => (
            <li key={item}>
              <span>{String(idx + 1).padStart(2, "0")}</span>
              <strong>{item}</strong>
            </li>
          ))}
        </ul>
        <div className="notebook-tabs" role="tablist" aria-label="Skill categories">
          {entries.map(([name], index) => (
            <button
              key={name}
              type="button"
              role="tab"
              aria-selected={page === index}
              className={`notebook-tab ${page === index ? "is-active" : ""}`}
              onClick={() => setPage(index)}
            >
              {name.split(" · ")[0]}
            </button>
          ))}
        </div>
      </div>
      <div className="notebook-spine" aria-hidden="true" />
      <div className="notebook-page notebook-right">
        <div className="notebook-header">
          <span>STACK OVERVIEW</span>
          <span>PAGE 0{page + 1}/0{entries.length}</span>
        </div>
        <div className="notebook-summary">
          {entries.map(([group, items], idx) => (
            <div key={group} className={`notebook-mini-block ${idx === page ? "is-highlighted" : ""}`}>
              <small>{group}</small>
              <p>{items.join(" · ")}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function DebugRunGame() {
  const canvasRef = useRef(null);
  const [gameState, setGameState] = useState("idle"); // idle | playing | over | won
  const [score, setScore] = useState(0);

  useEffect(() => {
    if (gameState !== "playing") return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    let animId = 0;
    const groundY = 172;
    const player = { x: 46, y: groundY - 24, vy: 0, w: 20, h: 24, onGround: true };
    const keys = { left: false, right: false };
    let worldX = 0;
    let commits = 0;
    let bugs = [
      { x: 220, alive: true },
      { x: 370, alive: true },
      { x: 520, alive: true },
    ];
    let coins = [
      { x: 160, y: 120, taken: false },
      { x: 300, y: 108, taken: false },
      { x: 450, y: 118, taken: false },
    ];
    const deployX = 610;

    const onKeyDown = (e) => {
      if (e.code === "ArrowRight" || e.code === "KeyD") keys.right = true;
      if (e.code === "ArrowLeft" || e.code === "KeyA") keys.left = true;
      if ((e.code === "Space" || e.code === "ArrowUp" || e.code === "KeyW") && player.onGround) {
        e.preventDefault();
        player.vy = -8.4;
        player.onGround = false;
      }
    };
    const onKeyUp = (e) => {
      if (e.code === "ArrowRight" || e.code === "KeyD") keys.right = false;
      if (e.code === "ArrowLeft" || e.code === "KeyA") keys.left = false;
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);

    const step = () => {
      if (keys.right) worldX += 2.8;
      if (keys.left) worldX = Math.max(0, worldX - 2.4);
      if (!keys.left && !keys.right) worldX += 1.35; // gentle auto-run

      player.vy += 0.42;
      player.y += player.vy;
      if (player.y >= groundY - player.h) {
        player.y = groundY - player.h;
        player.vy = 0;
        player.onGround = true;
      }

      // Draw background
      ctx.fillStyle = "#100f1b";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Grid lines
      ctx.strokeStyle = "rgba(139, 92, 246, 0.12)";
      ctx.lineWidth = 1;
      for (let gx = -(worldX % 32); gx < canvas.width; gx += 32) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, groundY);
        ctx.stroke();
      }

      // Ground
      ctx.fillStyle = "#1e1b2e";
      ctx.fillRect(0, groundY, canvas.width, canvas.height - groundY);
      ctx.fillStyle = "#8b5cf6";
      ctx.fillRect(0, groundY, canvas.width, 2);

      // Deploy pad
      const padScreenX = deployX - worldX;
      ctx.fillStyle = "#45d8c3";
      ctx.fillRect(padScreenX, groundY - 34, 24, 34);
      ctx.fillStyle = "#d9fff8";
      ctx.font = "10px monospace";
      ctx.fillText("DEPLOY", padScreenX - 6, groundY - 40);
      if (padScreenX <= player.x + player.w) {
        setScore(commits + 100);
        setGameState("won");
        return;
      }

      // Commits
      coins.forEach((coin) => {
        if (coin.taken) return;
        const cx = coin.x - worldX;
        ctx.fillStyle = "#f59e0b";
        ctx.beginPath();
        ctx.arc(cx, coin.y, 7, 0, Math.PI * 2);
        ctx.fill();
        if (Math.abs(cx - (player.x + player.w / 2)) < 16 && Math.abs(coin.y - (player.y + player.h / 2)) < 18) {
          coin.taken = true;
          commits += 25;
          setScore(commits);
        }
      });

      // Bugs
      let hit = false;
      bugs.forEach((bug) => {
        if (!bug.alive) return;
        const bx = bug.x - worldX;
        ctx.fillStyle = "#f43f5e";
        ctx.fillRect(bx, groundY - 16, 18, 16);
        ctx.fillStyle = "#fff";
        ctx.fillRect(bx + 3, groundY - 12, 3, 3);
        ctx.fillRect(bx + 12, groundY - 12, 3, 3);

        const overlapX = player.x + player.w > bx && player.x < bx + 18;
        const overlapY = player.y + player.h >= groundY - 16;
        if (overlapX && overlapY) {
          if (player.vy > 0 && player.y + player.h < groundY - 6) {
            bug.alive = false;
            player.vy = -6.5;
            commits += 30;
            setScore(commits);
          } else {
            hit = true;
          }
        }
      });

      // Player
      ctx.fillStyle = "#a78bfa";
      ctx.fillRect(player.x, player.y, player.w, player.h);
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(player.x + 12, player.y + 5, 4, 4);

      if (hit) {
        setGameState("over");
        return;
      }

      animId = requestAnimationFrame(step);
    };

    animId = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, [gameState]);

  const triggerJump = () => {
    window.dispatchEvent(new KeyboardEvent("keydown", { code: "Space" }));
  };

  return (
    <div className="debug-run-card" onClick={gameState === "playing" ? triggerJump : undefined}>
      <div className="debug-run-hud">
        <span><Terminal size={13} /> DEBUG RUN</span>
        <span>SCORE: {score}</span>
      </div>
      <canvas ref={canvasRef} width={440} height={204} className="debug-run-canvas" />
      {gameState !== "playing" && (
        <div className="debug-run-overlay">
          <strong>
            {gameState === "won" ? "DEPLOYED TO PROD!" : gameState === "over" ? "BUG HIT! TRY AGAIN" : "DEBUG RUN"}
          </strong>
          <small>← → to move · Space or click to jump · Stomp bugs, grab commits, reach deploy</small>
          <button
            type="button"
            className="button button-primary"
            onClick={(e) => {
              e.stopPropagation();
              setScore(0);
              setGameState("playing");
            }}
          >
            {gameState === "idle" ? <><Play size={14} /> Start run</> : <><RotateCcw size={14} /> Play again</>}
          </button>
        </div>
      )}
    </div>
  );
}

export function InteractiveSkillsHub({ skills, constellationSlot }) {
  const [mode, setMode] = useState("constellation"); // constellation | notebook | game

  return (
    <div className="skills-hub-wrap">
      <div className="skills-mode-bar" role="tablist" aria-label="Skills interactive view">
        <button
          type="button"
          role="tab"
          aria-selected={mode === "constellation"}
          className={`mode-pill ${mode === "constellation" ? "is-active" : ""}`}
          onClick={() => setMode("constellation")}
        >
          <Sparkles size={14} /> 3D Constellation
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === "notebook"}
          className={`mode-pill ${mode === "notebook" ? "is-active" : ""}`}
          onClick={() => setMode("notebook")}
        >
          <BookOpen size={14} /> Field Notebook
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === "game"}
          className={`mode-pill ${mode === "game" ? "is-active" : ""}`}
          onClick={() => setMode("game")}
        >
          <Gamepad2 size={14} /> Debug Run
        </button>
      </div>
      {mode === "constellation" && constellationSlot}
      {mode === "notebook" && <SkillsNotebook skills={skills} />}
      {mode === "game" && <DebugRunGame />}
    </div>
  );
}

export function DraggableDeskBoard({ reducedMotion }) {
  const boardRef = useRef(null);

  return (
    <div className="desk-board" ref={boardRef}>
      <div className="desk-board-label">INTERACTIVE DESK · DRAG ITEMS AROUND</div>

      <motion.div
        className="desk-item desk-polaroid"
        drag={!reducedMotion}
        dragConstraints={boardRef}
        dragElastic={0.12}
        whileHover={{ scale: 1.03, rotate: 0 }}
        whileDrag={{ scale: 1.06, zIndex: 20 }}
      >
        <img src={`${import.meta.env.BASE_URL}chandra-portrait.png`} alt="SomiReddy Chandra Shekhar Reddy" draggable={false} />
        <span>Chandra Shekhar</span>
      </motion.div>

      <motion.div
        className="desk-item desk-biz-card"
        drag={!reducedMotion}
        dragConstraints={boardRef}
        dragElastic={0.12}
        whileHover={{ scale: 1.03 }}
        whileDrag={{ scale: 1.06, zIndex: 20 }}
      >
        <span className="desk-card-brand">SOMIREDDY</span>
        <strong>Full-Stack &amp; Cloud</strong>
        <small>chandrareddy9545@gmail.com</small>
      </motion.div>

      <motion.div
        className="desk-item desk-sticky"
        drag={!reducedMotion}
        dragConstraints={boardRef}
        dragElastic={0.12}
        whileHover={{ scale: 1.04 }}
        whileDrag={{ scale: 1.07, zIndex: 20 }}
      >
        <strong>Open to Roles</strong>
        <p>Full-Stack · Cloud · SDE · Class of 2027</p>
      </motion.div>

      <motion.a
        className="desk-item desk-chip-gh"
        href="https://github.com/192372163/cloud-storage-system"
        target="_blank"
        rel="noreferrer"
        drag={!reducedMotion}
        dragConstraints={boardRef}
        dragElastic={0.12}
        whileDrag={{ scale: 1.08, zIndex: 20 }}
      >
        <Github size={16} />
        <span>GitHub</span>
      </motion.a>

      <motion.a
        className="desk-item desk-chip-mail"
        href="mailto:chandrareddy9545@gmail.com"
        drag={!reducedMotion}
        dragConstraints={boardRef}
        dragElastic={0.12}
        whileDrag={{ scale: 1.08, zIndex: 20 }}
      >
        <Mail size={16} />
        <span>Email</span>
      </motion.a>
    </div>
  );
}
