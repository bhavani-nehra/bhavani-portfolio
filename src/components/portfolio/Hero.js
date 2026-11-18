"use client";

import Image from "next/image";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown, DownloadSimple } from "@phosphor-icons/react";
import { useEffect } from "react";
import styles from "./site.module.css";

const EASE = [0.16, 1, 0.3, 1];

const STATS = [
  { to: 4, suffix: "", label: "Live platforms shipped" },
  { to: 100, suffix: "+", label: "Students trained" },
  { to: 40, suffix: "%", label: "Ops efficiency gain" },
  { to: 35, suffix: "%", label: "Engagement lift" },
];

function CountUp({ to, suffix, reduce }) {
  const value = useMotionValue(reduce ? to : 0);
  const text = useTransform(value, (v) => `${Math.round(v)}${suffix}`);

  useEffect(() => {
    if (reduce) return;
    const controls = animate(value, to, { duration: 1.6, delay: 0.5, ease: EASE });
    return () => controls.stop();
  }, [reduce, to, value]);

  return <motion.span>{text}</motion.span>;
}

function Identity({ className }) {
  return (
    <div className={className}>
      <span className={styles.avatar}>
        <span className={styles.avatarDisc} aria-hidden="true" />
        <Image
          src="/avatar.webp"
          alt="Portrait of Bhavani Nehra"
          width={560}
          height={560}
          sizes="8rem"
          className={styles.avatarImg}
          priority
        />
      </span>
      <div className={styles.boardWho}>
        <strong>Bhavani Nehra</strong>
        <span>Full-stack developer, Kalyan, India</span>
      </div>
      <span className={styles.open}>
        <span className={styles.openDot} aria-hidden="true" />
        Open for work
      </span>
    </div>
  );
}

function ProfileBoard() {
  const reduce = useReducedMotion();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [3, -3]), { stiffness: 110, damping: 18 });
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-4, 4]), { stiffness: 110, damping: 18 });

  const onMove = (event) => {
    if (reduce || event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    px.set((event.clientX - box.left) / box.width - 0.5);
    py.set((event.clientY - box.top) / box.height - 0.5);
  };
  const onLeave = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <div className={styles.boardWrap} onPointerMove={onMove} onPointerLeave={onLeave}>
      <motion.aside
        className={styles.board}
        style={reduce ? undefined : { rotateX, rotateY }}
        initial={reduce ? false : { opacity: 0, y: 36 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
        aria-label="Profile summary"
      >
        <Identity className={styles.boardHead} />

        <dl className={styles.boardStats}>
          {STATS.map((stat) => (
            <div key={stat.label} className={styles.boardStat}>
              <dt>{stat.label}</dt>
              <dd>
                <CountUp to={stat.to} suffix={stat.suffix} reduce={reduce} />
              </dd>
            </div>
          ))}
        </dl>

        <div className={styles.boardNow}>
          <h2>Now</h2>
          <p>
            <strong>Freelance full-stack developer</strong> building websites
            and web apps for businesses and startups.
          </p>
        </div>

        <div className={styles.boardNow}>
          <h2>Launching soon</h2>
          <ol className={styles.soonList}>
            <li>
              <strong>A startup management environment.</strong> Production-level
              SaaS for running a business, on web and mobile.
            </li>
            <li>
              <strong>Giantzfly.</strong> Export catalog and quote platform for
              international buyers.
            </li>
          </ol>
        </div>
      </motion.aside>
    </div>
  );
}

export function Hero({ headline, resumeHref }) {
  const reduce = useReducedMotion();

  const enter = (delay) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 26 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay, ease: EASE },
        };

  return (
    <div className={styles.heroShell}>
      <div className={styles.aurora} aria-hidden="true">
        <span className={`${styles.blob} ${styles.blobA}`} />
        <span className={`${styles.blob} ${styles.blobB}`} />
        <span className={`${styles.blob} ${styles.blobC}`} />
        <span className={`${styles.blob} ${styles.blobD}`} />
        <span className={styles.sweep} />
      </div>
      <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.heroCopy}>
        <Identity className={styles.mobileId} />
        <motion.h1 id="hero-title" className={styles.heroTitle} {...enter(0.05)}>
          {headline}
        </motion.h1>
        <motion.div className={styles.heroLead} {...enter(0.18)}>
          <p className={styles.leadMain}>
            Full-stack developer in Kalyan, India. I build{" "}
            <mark className={styles.mark}>dashboards</mark>,{" "}
            <mark className={styles.mark}>storefronts</mark> and{" "}
            <mark className={styles.mark}>CMS sites</mark> that real teams
            adopt.
          </p>
          <ul className={styles.leadList}>
            <li>
              <strong>Map first.</strong> I study how a business{" "}
              <mark className={styles.mark}>already works</mark> before
              designing anything.
            </li>
            <li>
              <strong>Ship the whole system.</strong>{" "}
              <mark className={styles.mark}>Interface, database and deployment</mark>
              , end to end.
            </li>
            <li>
              <strong>Proven range.</strong> A{" "}
              <mark className={styles.mark}>production SaaS</mark>, an{" "}
              <mark className={styles.mark}>export catalog</mark> for
              international buyers, plus e-commerce and operations tools.
            </li>
          </ul>
        </motion.div>
        <motion.div className={styles.heroActions} {...enter(0.3)}>
          <a href="#work" className={styles.primary}>
            View my work
            <ArrowDown size={18} weight="bold" aria-hidden="true" />
          </a>
          <a href={resumeHref} className={styles.ghost} download>
            Resume
            <DownloadSimple size={18} weight="bold" aria-hidden="true" />
          </a>
        </motion.div>
      </div>

      <ProfileBoard />
      </section>
    </div>
  );
}
