"use client";

import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Maximize2 } from "lucide-react";
import type { Slide, SlideBlock } from "@/types/slide";
import { SlideVisual } from "./SlideVisual";
import styles from "./Presentation.module.scss";

function Block({ block }: { block: SlideBlock }) {
  switch (block.type) {
    case "paragraph": return <p className={styles.paragraph}>{block.text}</p>;
    case "equation": return <div className={styles.equation}><strong>{block.expression}</strong>{block.explanation && <p>{block.explanation}</p>}</div>;
    case "list": return <ul className={styles.list}>{block.items.map((item) => <li key={item}>{item}</li>)}</ul>;
    case "callout": return <aside className={styles.callout}><span>{block.title}</span><p>{block.text}</p></aside>;
  }
}

export function Presentation({ slides }: { slides: Slide[] }) {
  const [active, setActive] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const current = slides[active];

  const go = useCallback((direction: number) => {
    setActive((index) => Math.min(slides.length - 1, Math.max(0, index + direction)));
  }, [slides.length]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight" || event.key === " ") { event.preventDefault(); go(1); }
      if (event.key === "ArrowLeft") { event.preventDefault(); go(-1); }
      if (event.key === "Home") setActive(0);
      if (event.key === "End") setActive(slides.length - 1);
      if (event.key === "Escape") setFullscreen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [go, slides.length]);

  if (!current) return null;

  return (
    <main className={`${styles.presentation} ${fullscreen ? styles.fullscreen : ""}`}>
      <header className={styles.topbar}>
        <a className={styles.brand} href="/" aria-label="Akira Matemática"><span className={styles.brandMark}>A.</span><span>AKIRA<span className={styles.brandLight}> / MAT</span></span></a>
        <div className={styles.topMeta}><span>ÁREA DE ESTUDO</span><b>MATEMÁTICA · ÁLGEBRA LINEAR</b></div>
        <button className={styles.iconButton} onClick={() => setFullscreen((value) => !value)} aria-label="Alternar tela cheia"><Maximize2 size={17} /></button>
      </header>

      <section className={styles.stage} aria-live="polite">
        <div className={styles.copy}>
          <div className={styles.eyebrow}><span />{current.eyebrow}</div>
          <h1>{current.title.split("\\n").map((line, index) => <span key={index}>{line}</span>)}</h1>
          {current.subtitle && <p className={styles.subtitle}>{current.subtitle}</p>}
          <div className={styles.blocks}>{current.blocks.map((block, index) => <Block block={block} key={index} />)}</div>
        </div>
        <div className={styles.art}><SlideVisual kind={current.visual} /></div>
      </section>

      <footer className={styles.controls}>
        <div className={styles.counter}><strong>{String(active + 1).padStart(2, "0")}</strong><span>/ {String(slides.length).padStart(2, "0")}</span></div>
        <div className={styles.progress} aria-label={`Slide ${active + 1} de ${slides.length}`}>
          <div style={{ width: `${((active + 1) / slides.length) * 100}%` }} />
        </div>
        <div className={styles.navigation}>
          <button onClick={() => go(-1)} disabled={active === 0} aria-label="Slide anterior"><ArrowLeft size={18} /></button>
          <button onClick={() => go(1)} disabled={active === slides.length - 1} aria-label="Próximo slide"><ArrowRight size={18} /></button>
        </div>
      </footer>
      <div className={styles.hint}>USE AS SETAS DO TECLADO PARA NAVEGAR</div>
    </main>
  );
}