"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import styles from "./site.module.css";

const skillGroups = [
  {
    category: "Development",
    skills: [
      { name: "Next.js and React", used: "Giantzfly, M.M.S, Trio Eyewear, Sanjeevani", desc: "App Router, server rendering, API routes, reusable components and full-stack applications." },
      { name: "TypeScript and JavaScript", used: "Giantzfly and web projects", desc: "Typed application logic, interactive interfaces and maintainable client-side behavior." },
      { name: "Node.js and REST APIs", used: "OMG Store and full-stack projects", desc: "Backend routes, third-party integrations and asynchronous data flows." },
      { name: "Flutter and Dart", used: "Stealth startup", desc: "Cross-platform mobile development for Android and iOS." },
      { name: "HTML5 and CSS3", used: "Responsive web projects", desc: "Semantic page structure, responsive layouts and interface styling." },
    ],
  },
  {
    category: "Tools",
    skills: [
      { name: "Git and GitHub", used: "Project version control", desc: "Source control and collaborative delivery workflows." },
      { name: "AWS, Vercel and Docker", used: "Startup and web deployments", desc: "Cloud deployment, hosting and containerized development workflows." },
      { name: "Sanity, Cloudinary and UploadThing", used: "Giantzfly, Trio Eyewear, M.M.S", desc: "Content management and media upload pipelines for client-managed sites." },
      { name: "Firebase, Redis and Brevo", used: "Sanjeevani and startup platform", desc: "Real-time data, caching and transactional email integrations." },
      { name: "Figma, Photoshop and Canva", used: "UI/UX and client work", desc: "Interface planning and supporting visual assets." },
    ],
  },
  {
    category: "AI workflows",
    skills: [
      { name: "Prompt engineering", used: "Daily development workflow", desc: "Writing structured prompts to support research, implementation and iteration." },
      { name: "AI-assisted development", used: "Development workflow", desc: "Using AI tools to accelerate exploration and implementation while reviewing the output against project requirements." },
      { name: "Human-led review", used: "Across AI-assisted tasks", desc: "Checking generated code and content for correctness, fit and maintainability before use." },
    ],
  },
  {
    category: "Technical foundations",
    skills: [
      { name: "MongoDB and Mongoose", used: "Sanjeevani, Trio Eyewear, M.M.S", desc: "Data modeling and database-backed application features." },
      { name: "Firebase and Redis", used: "Sanjeevani and startup platform", desc: "Authentication, real-time data and caching." },
      { name: "Authentication and integrations", used: "M.M.S and startup platform", desc: "Protected admin workflows, payment integrations and connected services." },
      { name: "SEO and responsive design", used: "Client websites", desc: "Search-ready site structure and layouts that adapt across devices." },
      { name: "UI/UX design", used: "Client projects", desc: "User-focused structure, visual hierarchy and interface planning." },
    ],
  },
  {
    category: "Quality & delivery",
    skills: [
      { name: "Testing and load testing", used: "Stealth startup", desc: "Automated checks and concurrent-traffic testing to catch issues before release." },
      { name: "CI/CD and deployment", used: "Stealth startup", desc: "Repeatable delivery pipelines for AWS and Vercel deployments." },
      { name: "User research and workflow mapping", used: "Startup and Sanjeevani", desc: "Interviews and observation to shape features around real needs and existing work." },
      { name: "Agile iteration and ownership", used: "Client and product work", desc: "Small feedback-led releases, clear communication and end-to-end follow-through." },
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
