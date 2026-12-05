"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "@phosphor-icons/react";
import { useState } from "react";
import { Pager } from "./Pager";
import styles from "./work.module.css";

const EASE = [0.16, 1, 0.3, 1];

export function ExperienceExplorer({ roles }) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [touched, setTouched] = useState(false);
  const role = roles[index];

  const pick = (i) => {
    setTouched(true);
    setIndex(i);
  };

  const onKey = (event) => {
    const last = roles.length - 1;
    if (event.key === "ArrowRight") pick(index === last ? 0 : index + 1);
    else if (event.key === "ArrowLeft") pick(index === 0 ? last : index - 1);
    else return;
    event.preventDefault();
  };

  return (
    <div className={styles.roles}>
      <div className={styles.switchBar}>
        <div className={styles.switchPrompt}>
          <strong>Explore all {roles.length} roles</strong>
          <span>Select a role to switch the experience details</span>
        </div>
        <div className={styles.roleTabs} role="tablist" aria-label="Roles" onKeyDown={onKey}>
          {roles.map((item, i) => (
            <button
              key={item.company}
              role="tab"
              type="button"
              aria-selected={i === index}
              aria-controls="role-panel"
              tabIndex={i === index ? 0 : -1}
              className={styles.roleTab}
              onClick={() => pick(i)}
            >
              <span className={styles.roleYear}>{item.year}</span>
              <span className={styles.roleCompany}>{item.short}</span>
              {i === index && (
                <motion.span
                  layoutId="role-tab-line"
                  className={styles.roleLine}
                  transition={{ duration: reduce ? 0 : 0.4, ease: EASE }}
                />
              )}
            </button>
          ))}
        </div>
      </div>

      <Pager
        index={index}
        items={roles.map((item) => item.short)}
        label="role"
        hint={touched ? null : `Tap the arrows to move through all ${roles.length} roles`}
        onSelect={pick}
      />

      <AnimatePresence mode="wait" initial={false}>
        <motion.article
          key={role.company}
          id="role-panel"
          role="tabpanel"
          className={styles.xPanel}
          initial={{ opacity: 0, y: reduce ? 0 : 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: reduce ? 0 : -10 }}
          transition={{ duration: reduce ? 0 : 0.3, ease: EASE }}
        >
          <header className={styles.xHead}>
            <div>
              <h3 className={styles.roleName}>{role.company}</h3>
              <p className={styles.roleMeta}>
                {role.role}
                <span>{role.period}</span>
                <span>{role.type}</span>
              </p>
            </div>
            <p className={styles.roleStat}>
              <strong>{role.stat}</strong>
              <span>{role.statLabel}</span>
            </p>
          </header>

          <div className={styles.xGrid}>
            <section className={styles.xBlock}>
              <h4>What I did</h4>
              <ul className={styles.wins}>
                {role.did.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </section>

            <section className={styles.xBlock}>
              <h4>What I learned</h4>
              <ul className={styles.wins}>
                {role.learned.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </section>

            <section className={styles.xBlock}>
              <h4>Skills it built</h4>
              <ul className={styles.roleTech} aria-label="Skills developed">
                {role.skills.map((skill) => (
                  <li key={skill} className={styles.skillPill}>
                    {skill}
                  </li>
                ))}
              </ul>
              <h4 className={styles.xSub}>Stack</h4>
              <ul className={styles.roleTech} aria-label="Stack">
                {role.tech.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </section>

            <section className={`${styles.xBlock} ${styles.xResult}`}>
              <h4>What came of it</h4>
              <p>{role.done}</p>
              {role.link && (
                <a
                  href={role.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.roleLink}
                >
                  Visit live site
                  <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
                </a>
              )}
            </section>
          </div>
        </motion.article>
      </AnimatePresence>
    </div>
  );
}
