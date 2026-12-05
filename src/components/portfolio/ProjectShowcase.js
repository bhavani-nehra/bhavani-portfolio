"use client";

import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useRef, useState } from "react";
import { Pager } from "./Pager";
import styles from "./work.module.css";

const EASE = [0.16, 1, 0.3, 1];
const CASE_TABS = [
  { key: "problem", label: "Problem" },
  { key: "build", label: "Build" },
  { key: "result", label: "Result" },
];

function caseContent(project, tab) {
  if (tab === "problem") return project.problem;
  if (tab === "build") return project.system.slice(0, 3);
  return project.impact;
}

export function ProjectShowcase({ projects }) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [caseTab, setCaseTab] = useState("problem");
  const [touched, setTouched] = useState(false);
  const project = projects[index];

  const stageRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start end", "end start"],
  });
  const parallax = useTransform(scrollYProgress, [0, 1], [18, -18]);

  // Pointer tilt for the preview frame (desktop mouse only).
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const tiltX = useSpring(useTransform(py, [-0.5, 0.5], [4, -4]), {
    stiffness: 120,
    damping: 18,
  });
  const tiltY = useSpring(useTransform(px, [-0.5, 0.5], [-5, 5]), {
    stiffness: 120,
    damping: 18,
  });

  const select = (next) => {
    if (next === index) return;
    setTouched(true);
    setDirection(next > index ? 1 : -1);
    setIndex(next);
    setCaseTab("problem");
  };

  const step = (delta) =>
    select((index + delta + projects.length) % projects.length);

  const onTabKey = (event) => {
    if (event.key === "ArrowRight") step(1);
    else if (event.key === "ArrowLeft") step(-1);
    else return;
    event.preventDefault();
  };

  const onPointerMove = (event) => {
    if (reduce || event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    px.set((event.clientX - box.left) / box.width - 0.5);
    py.set((event.clientY - box.top) / box.height - 0.5);
  };

  const resetPointer = () => {
    px.set(0);
    py.set(0);
  };

  const shift = reduce ? 0 : 36;

  return (
    <div className={styles.work}>
      <div className={styles.switchBar}>
        <div className={styles.switchPrompt}>
          <strong>Explore all {projects.length} projects</strong>
          <span>Select a project to switch the featured case study</span>
        </div>
        <div
          className={styles.tabs}
          role="tablist"
          aria-label="Projects"
          onKeyDown={onTabKey}
        >
          {projects.map((item, i) => (
            <button
              key={item.id}
              id={`tab-${item.id}`}
              role="tab"
              type="button"
              aria-selected={i === index}
              aria-controls="project-stage"
              tabIndex={i === index ? 0 : -1}
              className={styles.tab}
              onClick={() => select(i)}
            >
              <span className={styles.tabName}>{item.name}</span>
              <span className={styles.tabMeta}>{item.timeframe}</span>
              {i === index && (
                <motion.span
                  layoutId="work-tab-line"
                  className={styles.tabLine}
                  transition={{ duration: reduce ? 0 : 0.4, ease: EASE }}
                />
              )}
            </button>
          ))}
        </div>
      </div>

      <Pager
        index={index}
        items={projects.map((item) => item.name)}
        label="project"
        hint={touched ? null : "Swipe the project or tap the arrows to see all six"}
        onSelect={select}
      />

      <motion.div
        ref={stageRef}
        id="project-stage"
        role="tabpanel"
        aria-labelledby={`tab-${project.id}`}
        className={styles.swipeArea}
        drag={reduce ? false : "x"}
        dragDirectionLock
        dragSnapToOrigin
        dragElastic={0.12}
        onDragEnd={(_, info) => {
          if (info.offset.x < -70) step(1);
          else if (info.offset.x > 70) step(-1);
        }}
      >
        <AnimatePresence mode="wait" initial={false} custom={direction}>
          <motion.div
            key={project.id}
            className={styles.stage}
            custom={direction}
            initial={{ opacity: 0, x: direction * shift }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -shift }}
            transition={{ duration: reduce ? 0 : 0.38, ease: EASE }}
          >
            <div
              className={styles.visual}
              onPointerMove={onPointerMove}
              onPointerLeave={resetPointer}
            >
              <motion.div
                className={styles.frame}
                style={
                  reduce
                    ? undefined
                    : { rotateX: tiltX, rotateY: tiltY, y: parallax }
                }
              >
                <Image
                  src={project.preview}
                  alt={project.previewAlt}
                  width={1600}
                  height={1000}
                  sizes="(min-width: 900px) 56vw, 92vw"
                  className={styles.shot}
                  priority={index === 0}
                  draggable={false}
                />
              </motion.div>
            </div>

            <div className={styles.info}>
              <div className={styles.titleRow}>
                <h3 className={styles.name}>{project.name}</h3>
                {project.status && (
                  <span
                    className={`${styles.status} ${
                      project.status === "Rebuilding"
                        ? styles.statusRebuild
                        : styles.statusSoon
                    }`}
                  >
                    <span className={styles.statusDot} aria-hidden="true" />
                    {project.status}
                  </span>
                )}
              </div>
              <p className={styles.tagline}>{project.tagline}</p>

              <dl className={styles.metrics}>
                {project.metrics.map((metric) => (
                  <div key={metric.label} className={styles.metric}>
                    <dt>{metric.label}</dt>
                    <dd>{metric.value}</dd>
                  </div>
                ))}
              </dl>

              <ul className={styles.stack} aria-label="Stack">
                {project.stack.slice(0, 4).map((item) => (
                  <li key={item}>{item}</li>
                ))}
                {project.stack.length > 4 && (
                  <li className={styles.stackMore}>
                    +{project.stack.length - 4}
                  </li>
                )}
              </ul>

              <div className={styles.actions}>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={styles.primary}
                  >
                    View live site
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </motion.div>

      <section
        id="case-panel"
        className={styles.case}
        aria-label={`${project.name} case study`}
      >
        <div className={styles.caseTabs} role="group" aria-label="Case study part">
          {CASE_TABS.map((item) => (
            <button
              key={item.key}
              type="button"
              aria-pressed={caseTab === item.key}
              className={styles.caseTab}
              onClick={() => setCaseTab(item.key)}
            >
              {item.label}
              {caseTab === item.key && (
                <motion.span
                  layoutId="case-tab-pill"
                  className={styles.casePill}
                  transition={{ duration: reduce ? 0 : 0.35, ease: EASE }}
                />
              )}
            </button>
          ))}
        </div>
        <ul key={`${project.id}-${caseTab}`} className={styles.caseList}>
          {caseContent(project, caseTab).map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
