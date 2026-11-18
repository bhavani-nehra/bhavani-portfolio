"use client";

import { CaretLeft, CaretRight } from "@phosphor-icons/react";
import styles from "./work.module.css";

// Mobile / tablet pager: makes "there is more, tap or swipe" obvious.
export function Pager({ index, items, label, hint, onSelect }) {
  const count = items.length;
  const go = (delta) => onSelect((index + delta + count) % count);

  return (
    <div className={styles.pager} role="group" aria-label={`${label} pager`}>
      <div className={styles.pagerRow}>
        <button
          type="button"
          className={styles.pagerBtn}
          onClick={() => go(-1)}
          aria-label={`Previous ${label}`}
        >
          <CaretLeft size={20} weight="bold" aria-hidden="true" />
        </button>
        <p className={styles.pagerLabel} aria-live="polite">
          <strong>{items[index]}</strong>
          <span>
            {index + 1} of {count}
          </span>
        </p>
        <button
          type="button"
          className={styles.pagerBtn}
          onClick={() => go(1)}
          aria-label={`Next ${label}`}
        >
          <CaretRight size={20} weight="bold" aria-hidden="true" />
        </button>
      </div>
      <div className={styles.dots}>
        {items.map((name, i) => (
          <button
            key={name}
            type="button"
            className={`${styles.dot} ${i === index ? styles.dotOn : ""}`}
            aria-label={`Show ${name}`}
            aria-current={i === index}
            onClick={() => onSelect(i)}
          />
        ))}
      </div>
      {hint && <p className={styles.hint}>{hint}</p>}
    </div>
  );
}
