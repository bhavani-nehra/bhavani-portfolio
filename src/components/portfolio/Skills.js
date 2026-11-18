"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import styles from "./site.module.css";

const skillGroups = [
  {
    category: "Frontend",
    skills: [
      { name: "Next.js", used: "Giantzfly, Trio Eyewear, Sanjeevani", desc: "App Router, server rendering, API routes and full-stack apps." },
      { name: "React", used: "Every project", desc: "Component architecture, hooks, composition and state." },
      { name: "Responsive CSS", used: "Every project", desc: "Mobile-first layouts, clear hierarchy and motion that earns its place." },
    ],
  },
  {
    category: "Backend",
    skills: [
      { name: "MongoDB", used: "Sanjeevani, Trio Eyewear, M.M.S", desc: "Schema design, data modeling and Atlas workflows." },
      { name: "Firebase", used: "Sanjeevani, OMG Store", desc: "Auth, Firestore, real-time updates and hosting." },
      { name: "REST APIs", used: "Every project", desc: "API design, integrations and async data flows." },
    ],
  },
  {
    category: "Design",
    skills: [
      { name: "UI/UX design", used: "Every project", desc: "Figma thinking, responsive systems, interfaces built around real users." },
      { name: "Photoshop", used: "Client work", desc: "Graphics, mockups and supporting design assets." },
      { name: "Git and GitHub", used: "Every project", desc: "Version control, branching and release discipline." },
    ],
  },
  {
    category: "People",
    skills: [
      { name: "Public speaking", used: "Robokart workshops", desc: "Presented to rooms of 60 to 100 students across colleges." },
      { name: "Project ownership", used: "Every project", desc: "End-to-end delivery and steady client communication." },
      { name: "Prompt engineering", used: "Daily workflow", desc: "AI-assisted development with structured prompting." },
    ],
  },
];

export default function Skills() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const group = skillGroups[active];

  return (
    <div className={styles.skills}>
      <div className={styles.skillTabs} role="tablist" aria-label="Skill areas">
        {skillGroups.map((item, i) => (
          <button
            key={item.category}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-controls="skill-panel"
            className={styles.skillTab}
            onClick={() => setActive(i)}
          >
            {item.category}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.ul
          key={group.category}
          id="skill-panel"
          role="tabpanel"
          className={styles.skillList}
          initial={{ opacity: 0, y: reduce ? 0 : 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.28, ease: [0.16, 1, 0.3, 1] }}
        >
          {group.skills.map((skill) => (
            <li key={skill.name} className={styles.skillRow}>
              <h3>{skill.name}</h3>
              <p>{skill.desc}</p>
              <span>Used in: {skill.used}</span>
            </li>
          ))}
        </motion.ul>
      </AnimatePresence>
    </div>
  );
}
