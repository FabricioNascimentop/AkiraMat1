"use client";

import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Maximize2 } from "lucide-react";
import type { Slide } from "@/types/slide";
import { SlideVisual } from "./SlideVisual";
import styles from "./Presentation.module.scss";

export function Presentation({ slides }: { slides: Slide[] }) {
  const [active, setActive] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const current = slides[active];

  const go = useCallback(
    (direction: number) => {
      setActive((index) =>
        Math.min(slides.length - 1, Math.max(0, index + direction)),
      );
    },
    [slides.length],
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.target instanceof HTMLInputElement ||
        event.target instanceof HTMLButtonElement
      )
        return;
      if (event.key === "ArrowRight" || event.key === " ") {
        event.preventDefault();
        go(1);
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        go(-1);
      }
      if (event.key === "Home") setActive(0);
      if (event.key === "End") setActive(slides.length - 1);
      if (event.key === "Escape") setFullscreen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [go, slides.length]);

  if (!current) return null;

  const isIntro = current.visual === "intro";
  const isGaussian = current.visual === "gaussian";

  return (
    <main
      className={`${styles.presentation} ${fullscreen ? styles.fullscreen : ""} ${isIntro ? styles.introStage : ""}`}
    >
      <header className={styles.topbar}>
        <a className={styles.brand} href="/" aria-label="Akira Matemática">
          <span className={styles.brandMark}>A.</span>
          <span>
            AKIRA<span className={styles.brandLight}> / MAT</span>
          </span>
        </a>
        <div className={styles.topMeta}>
          <span>ÁREA DE ESTUDO</span>
          <b>MATEMÁTICA · ÁLGEBRA LINEAR</b>
        </div>
        <button
          className={styles.iconButton}
          onClick={() => setFullscreen((value) => !value)}
          aria-label="Alternar tela cheia"
        >
          <Maximize2 size={17} />
        </button>
      </header>

      {isIntro ? (
        <section className={styles.intro}>
          <span className={styles.introPill}>{current.eyebrow}</span>
          <h1>
            Apresentação <em>Interativa</em>
          </h1>
          <p>
            <strong>Álgebra linear + economia</strong>
            <br />
            {current.subtitle}
          </p>
          <button className={styles.startButton} onClick={() => go(1)}>
            Iniciar Apresentação <ArrowRight size={17} />
          </button>
        </section>
      ) : (
        <section className={styles.chapter}>
          <div className={styles.chapterHeading}>
            <div>
              <span className={styles.eyebrow}>{current.eyebrow}</span>
              <h1>{current.title}</h1>
            </div>
            {current.section && (
              <span className={styles.sectionTag}>{current.section}</span>
            )}
          </div>

          <div
            className={`${styles.chapterBody} ${isGaussian ? styles.gaussianBody : ""}`}
          >
            {!isGaussian && (
              <div className={styles.copy}>
                <span className={styles.contentLabel}>CONTEÚDO</span>
                {/* TEXTO DO SLIDE: edite subtitle/question em src/data/slides.ts. */}
                <p className={styles.subtitle}>{current.subtitle}</p>
                {current.question && (
                  <aside className={styles.callout}>
                    <span>PERGUNTA CENTRAL</span>
                    <p>“{current.question}”</p>
                  </aside>
                )}
              </div>
            )}
            <div className={styles.art}>
              <SlideVisual kind={current.visual} />
            </div>
          </div>
        </section>
      )}

      <footer className={styles.controls}>
        <div className={styles.counter}>
          <strong>{String(active + 1).padStart(2, "0")}</strong>
          <span> / {String(slides.length).padStart(2, "0")}</span>
        </div>
        <div
          className={styles.progress}
          aria-label={`Slide ${active + 1} de ${slides.length}`}
        >
          <div style={{ width: `${((active + 1) / slides.length) * 100}%` }} />
        </div>
        <div className={styles.navigation}>
          <button
            onClick={() => go(-1)}
            disabled={active === 0}
            aria-label="Slide anterior"
          >
            <ArrowLeft size={18} />
          </button>
          <button
            onClick={() => go(1)}
            disabled={active === slides.length - 1}
            aria-label="Próximo slide"
          >
            <ArrowRight size={18} />
          </button>
        </div>
      </footer>
      <div className={styles.hint}>USE AS SETAS DO TECLADO PARA NAVEGAR</div>
    </main>
  );
}
