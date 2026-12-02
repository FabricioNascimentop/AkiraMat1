"use client";

import styles from "./SlideVisual.module.scss";

type Props = { kind?: "vectors" | "matrix" | "system" | "abstract" };

export function SlideVisual({ kind = "abstract" }: Props) {
  return (
    <div className={`${styles.visual} ${styles[kind]}`} aria-hidden="true">
      {kind === "vectors" && (
        <svg viewBox="0 0 440 340" role="presentation">
          <defs><marker id="arrow" markerWidth="8" markerHeight="8" refX="5" refY="3" orient="auto"><path d="M0,0 L0,6 L6,3 z" /></marker></defs>
          <path className={styles.axis} d="M48 286H400 M78 310V28" />
          <path className={styles.vector} d="M78 286L330 86" markerEnd="url(#arrow)" />
          <path className={styles.dash} d="M330 86V286H78" />
          <circle cx="330" cy="86" r="6" />
          <text x="342" y="80">v</text><text x="337" y="306">x</text><text x="56" y="35">y</text>
        </svg>
      )}
      {kind === "matrix" && (
        <div className={styles.matrixArt}>
          <span>[</span><div><b>2</b><b>−1</b><b>0</b><b>3</b></div><span>]</span>
        </div>
      )}
      {kind === "system" && (
        <div className={styles.systemArt}><span>2x + y = 7</span><span>x − y = 2</span><i /><i /></div>
      )}
      {kind === "abstract" && <><div className={styles.orbit} /><div className={styles.orbitTwo} /><div className={styles.core} /><span className={styles.dot} /></>}
      <span className={styles.visualLabel}>LINEAR SPACE / 01</span>
    </div>
  );
}