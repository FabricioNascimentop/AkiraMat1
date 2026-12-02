"use client";

import { useMemo, useState } from "react";
import styles from "./SlideVisual.module.scss";
import type { VisualKind } from "@/types/slide";

type Props = { kind: VisualKind };
type Matrix = number[][];

function randomMatrix(): Matrix {
  return Array.from({ length: 2 }, () => Array.from({ length: 2 }, () => Math.floor(Math.random() * 9) + 1));
}

function MatrixGrid({ values, symbolic = false }: { values: Matrix; symbolic?: boolean }) {
  return <div className={styles.matrixGrid}>{values.map((row, i) => row.map((value, j) => <span key={`${i}-${j}`}>{symbolic ? <><i>a</i><sub>{i + 1}{j + 1}</sub></> : value}</span>))}</div>;
}

const gaussianSteps = [
  { label: "Sistema original", lines: ["2x + y = 7", "x − y = 2"], note: "Duas equações e duas incógnitas." },
  { label: "Eliminar x da segunda equação", lines: ["2x + y = 7", "2(x − y = 2) → 2x − 2y = 4", "−3y = −3"], note: "Subtraímos a primeira equação da segunda transformada." },
  { label: "Encontrar y", lines: ["2x + y = 7", "−3y = −3", "y = 1"], note: "Dividimos a segunda equação por −3." },
  { label: "Substituição", lines: ["2x + 1 = 7", "2x = 6", "x = 3  e  y = 1"], note: "Substituímos y na primeira equação e encontramos x." }
];

export function SlideVisual({ kind }: Props) {
  const [rows, setRows] = useState(5);
  const [cols, setCols] = useState(5);
  const [symbolic, setSymbolic] = useState(true);
  const [a, setA] = useState<Matrix>([[1, 3], [2, 4]]);
  const [b, setB] = useState<Matrix>([[5, 6], [7, 8]]);
  const [matrixMode, setMatrixMode] = useState(false);
  const [step, setStep] = useState(0);
  const [demand, setDemand] = useState(100);
  const sum = useMemo(() => a.map((row, i) => row.map((value, j) => value + b[i][j])), [a, b]);
  const production = demand * 1.428;

  if (kind === "intro") return null;

  if (kind === "dimension") {
    return <div className={styles.panel}>
      <h3>Visualizador de Dimensão</h3>
      <div className={styles.rangeRow}>
        <label>Linhas (m): <b>{rows}</b><input type="range" min="1" max="5" value={rows} onChange={(e) => setRows(Number(e.target.value))} /></label>
        <label>Colunas (n): <b>{cols}</b><input type="range" min="1" max="5" value={cols} onChange={(e) => setCols(Number(e.target.value))} /></label>
      </div>
      <div className={styles.result}>Dimensão: {rows} × {cols} ({rows * cols} elementos)</div>
      <div className={styles.dimensionGrid} style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
        {Array.from({ length: rows * cols }, (_, index) => <span key={index}>{symbolic ? <><i>a</i><sub>{Math.floor(index / cols) + 1},{index % cols + 1}</sub></> : (index * 3 + 7) % 19}</span>)}
      </div>
      <button className={styles.action} onClick={() => setSymbolic((value) => !value)}>Mostrar {symbolic ? "valores numéricos" : "índices aᵢⱼ"}</button>
    </div>;
  }

  if (kind === "addition") return <div className={styles.panel}>
    <h3>Simulador de Soma de Matrizes 2×2</h3>
    <div className={styles.sumLayout}><div className={styles.matrixBox}><small>Matriz A</small><MatrixGrid values={a} /></div><b className={styles.operator}>+</b><div className={styles.matrixBox}><small>Matriz B</small><MatrixGrid values={b} /></div><b className={styles.operator}>=</b><div className={styles.matrixBox}><small>Resultado A + B</small><MatrixGrid values={sum} /></div></div>
    <button className={styles.action} onClick={() => { setA(randomMatrix()); setB(randomMatrix()); }}>Sortear valores de A e B</button>
    <p className={styles.result}>Cada elemento é somado à posição correspondente.</p>
  </div>;

  if (kind === "systems") return <div className={styles.panel}>
    <h3>Sistema de equações lineares</h3>
    {!matrixMode ? <div className={styles.equationBox}><p>2x + 3y = 8</p><p>4x − y = 5</p><small>Sistema de equações lineares original</small></div> : <div className={styles.equationBox}><div className={styles.matrixNotation}><span>[ 2&nbsp; 3 ]</span><span>[ x ]</span><span>[ 8 ]</span><span>[ 4&nbsp; −1 ]</span><span>[ y ]</span><span>[ 5 ]</span></div><small>AX = B · coeficientes, incógnitas e termos independentes</small></div>}
    <button className={styles.action} onClick={() => setMatrixMode((value) => !value)}>Alternar para {matrixMode ? "sistema de equações" : "Matriz (AX = B)"}</button>
    <div className={styles.matrixExample}><small>Exemplo de matriz 3 × 3</small><div>{[[2, 1, 0], [1, 3, 2], [0, 2, 4]].flat().map((value, index) => <span key={index}>{value}</span>)}</div></div>
  </div>;

  if (kind === "gaussian") {
    const current = gaussianSteps[step];
    return <div className={styles.panel}>
      <h3>Passo a passo da eliminação gaussiana</h3>
      <div className={styles.stepMeta}>ETAPA {step + 1} DE {gaussianSteps.length} · {current.label}</div>
      <div className={styles.stepsEquations}>{current.lines.map((line) => <p key={line}>{line}</p>)}</div>
      <p className={styles.stepNote}>{current.note}</p>
      <div className={styles.stepActions}><button className={styles.action} onClick={() => setStep((value) => (value + 1) % gaussianSteps.length)}>{step === gaussianSteps.length - 1 ? "Reiniciar exemplo" : "Próximo passo"}</button><button className={styles.secondary} onClick={() => setStep(0)}>Recomeçar</button></div>
    </div>;
  }

  return <div className={styles.panel}>
    <h3>Simulador de Demanda Leontief</h3>
    <label className={styles.demandLabel}>Demanda final exógena (D): <b>{demand} mi</b><input type="range" min="0" max="300" step="10" value={demand} onChange={(e) => setDemand(Number(e.target.value))} /></label>
    <div className={styles.result}>Produção total necessária (X): <strong>{production.toFixed(1)} mi</strong></div>
    <p className={styles.stepNote}>Exemplo simplificado com multiplicador econômico constante de 1,428.</p>
  </div>;
}
