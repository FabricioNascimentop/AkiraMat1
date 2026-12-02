"use client";

import { useMemo, useState } from "react";
import styles from "./SlideVisual.module.scss";
import type { VisualKind } from "@/types/slide";

type Props = { kind: VisualKind };
type Matrix = number[][];

function randomMatrix(): Matrix {
  return Array.from({ length: 3 }, () =>
    Array.from({ length: 3 }, () => Math.floor(Math.random() * 9) + 1),
  );
}

function MatrixGrid({
  values,
  symbolic = false,
  tone = "neutral",
  highlightRow,
  highlightColumn,
  highlightCell,
}: {
  values: Matrix;
  symbolic?: boolean;
  tone?: "neutral" | "matrixA" | "matrixB" | "matrixResult";
  highlightRow?: number;
  highlightColumn?: number;
  highlightCell?: [number, number];
}) {
  return (
    <div className={styles.matrixGrid}>
      {values.map((row, i) =>
        row.map((value, j) => {
          const highlighted = i === highlightRow || j === highlightColumn ||
            (highlightCell?.[0] === i && highlightCell?.[1] === j);
          return (
            <span key={`${i}-${j}`} className={`${styles[tone]} ${highlighted ? styles.matrixHighlighted : ""}`}>
              {symbolic ? <><i>a</i><sub>{i + 1}{j + 1}</sub></> : value}
            </span>
          );
        }),
      )}
    </div>
  );
}

const gaussianSteps = [
  {
    label: "Sistema original",
    equations: ["2x + y = 7", "x − y = 2"],
    matrix: [[2, 1, 7], [1, -1, 2]],
    operation: "Matriz aumentada inicial",
    note: "Organizamos os coeficientes das incógnitas e os termos independentes na matriz aumentada.",
  },
  {
    label: "Eliminar x da segunda linha",
    equations: ["2x + y = 7", "2(x − y) = 2 · 2", "2x − 2y = 4", "−3y = −3"],
    matrix: [[2, 1, 7], [0, -3, -3]],
    operation: "L₂ ← 2L₂ − L₁",
    note: "Multiplicamos a segunda equação por 2 e subtraímos a primeira. Na matriz, a mesma operação elementar zera o primeiro coeficiente da segunda linha.",
  },
  {
    label: "Isolar y",
    equations: ["2x + y = 7", "−3y = −3", "y = 1"],
    matrix: [[2, 1, 7], [0, 1, 1]],
    operation: "L₂ ← −⅓L₂",
    note: "Dividimos todos os elementos da segunda linha por −3. A linha passa a representar diretamente y = 1.",
  },
  {
    label: "Substituição retroativa",
    equations: ["2x + 1 = 7", "2x = 6", "x = 3", "Solução: (x, y) = (3, 1)"],
    matrix: [[2, 1, 7], [0, 1, 1]],
    operation: "Usar y = 1 na primeira equação",
    note: "Com y = 1, substituímos na primeira equação: 2x + 1 = 7. Logo, x = 3. A solução do sistema é (3, 1).",
  },
];

const technicalCoefficients = [
  [0.2, 0.1],
  [0.3, 0.2],
];

function solveLeontief(d1: number, d2: number) {
  // X = (I - A)^-1 D; A segue a convenção coluna = setor produtor.
  const a = technicalCoefficients;
  const m11 = 1 - a[0][0];
  const m12 = -a[0][1];
  const m21 = -a[1][0];
  const m22 = 1 - a[1][1];
  const determinant = m11 * m22 - m12 * m21;

  if (Math.abs(determinant) < 1e-10) return null;

  return [
    (m22 * d1 - m12 * d2) / determinant,
    (-m21 * d1 + m11 * d2) / determinant,
  ];
}

export function SlideVisual({ kind }: Props) {
  const [rows, setRows] = useState(5);
  const [cols, setCols] = useState(5);
  const [symbolic, setSymbolic] = useState(true);
  const [a, setA] = useState<Matrix>([[1, 3, 2], [2, 4, 1], [3, 1, 2]]);
  const [b, setB] = useState<Matrix>([[5, 6, 1], [7, 8, 2], [4, 3, 9]]);
  const [matrixMode, setMatrixMode] = useState(false);
  const [step, setStep] = useState(0);
  const [selectedCell, setSelectedCell] = useState<[number, number]>([0, 0]);
  const [demandAgriculture, setDemandAgriculture] = useState(80);
  const [demandIndustry, setDemandIndustry] = useState(60);

  const sum = useMemo(
    () => a.map((row, i) => row.map((value, j) => value + b[i][j])),
    [a, b],
  );
  const product = useMemo(
    () =>
      a.map((row) =>
        b[0].map((_, column) =>
          row.reduce((total, value, index) => total + value * b[index][column], 0),
        ),
      ),
    [a, b],
  );
  const [selectedRow, selectedColumn] = selectedCell;
  const selectedTerms = a[selectedRow].map((value, index) => ({ left: value, right: b[index][selectedColumn] }));
  const selectedCalculation = selectedTerms.reduce((total, term) => total + term.left * term.right, 0);

  if (kind === "intro") return null;

  if (kind === "dimension") {
    return (
      <div className={styles.panel}>
        <h3>Visualizador de dimensão</h3>
        <div className={styles.rangeRow}>
          <label>
            Linhas (m): <b>{rows}</b>
            <input type="range" min="1" max="5" value={rows} onChange={(e) => setRows(Number(e.target.value))} />
          </label>
          <label>
            Colunas (n): <b>{cols}</b>
            <input type="range" min="1" max="5" value={cols} onChange={(e) => setCols(Number(e.target.value))} />
          </label>
        </div>
        <div className={styles.result}>Dimensão: {rows} × {cols} ({rows * cols} elementos)</div>
        <div className={styles.dimensionGrid} style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
          {Array.from({ length: rows * cols }, (_, index) => (
            <span key={index}>
              {symbolic ? <><i>a</i><sub>{Math.floor(index / cols) + 1},{index % cols + 1}</sub></> : (index * 3 + 7) % 19}
            </span>
          ))}
        </div>
        <button className={styles.action} onClick={() => setSymbolic((value) => !value)}>
          Mostrar {symbolic ? "valores numéricos" : "índices aᵢⱼ"}
        </button>
      </div>
    );
  }

  if (kind === "addition") {
    return (
      <div className={styles.panel}>
        <h3>Operação entre matrizes · 3 × 3</h3>
        <div className={styles.matrixOperation}>
          <div className={styles.matrixBox}><small>MATRIZ A · 3 × 3</small><MatrixGrid values={a} tone="matrixA" /></div>
          <b className={styles.operator}>×</b>
          <div className={styles.matrixBox}><small>MATRIZ B · 3 × 3</small><MatrixGrid values={b} tone="matrixB" /></div>
          <b className={styles.operator}>=</b>
          <div className={styles.matrixBox}><small>RESULTADO A × B</small><MatrixGrid values={product} tone="matrixResult" /></div>
        </div>
        <button className={styles.action} onClick={() => { setA(randomMatrix()); setB(randomMatrix()); }}>Gerar novas matrizes</button>
      </div>
    );
  }

  if (kind === "multiplication") {
    return (
      <div className={styles.panel}>
        <h3>Multiplicação de matrizes · 3 × 3</h3>
        <div className={styles.matrixOperation}>
          <div className={styles.matrixBox}><small>MATRIZ A · LINHA DESTACADA</small><MatrixGrid values={a} tone="matrixA" highlightRow={selectedRow} /></div>
          <b className={styles.operator}>×</b>
          <div className={styles.matrixBox}><small>MATRIZ B · COLUNA DESTACADA</small><MatrixGrid values={b} tone="matrixB" highlightColumn={selectedColumn} /></div>
          <b className={styles.operator}>=</b>
          <div className={styles.matrixBox}><small>PRODUTO A × B</small><MatrixGrid values={product} tone="matrixResult" highlightCell={selectedCell} /></div>
        </div>
        <div className={styles.cellPicker}>
          <span>Selecione um elemento do resultado:</span>
          <div>
            {product.map((row, i) => row.map((value, j) => (
              <button key={`${i}-${j}`} className={selectedRow === i && selectedColumn === j ? styles.selectedCell : ""} onClick={() => setSelectedCell([i, j])} aria-pressed={selectedRow === i && selectedColumn === j}>
                c{i + 1}{j + 1} = {value}
              </button>
            )))}
          </div>
        </div>
        <div className={styles.calculation}>
          <small>CÁLCULO DO ELEMENTO c{selectedRow + 1}{selectedColumn + 1}</small>
          <strong className={styles.calculationTerms}>
            {selectedTerms.map((term, index) => (
              <span key={index}>
                {index > 0 && <i> + </i>}
                <b className={styles.factorA}>{term.left}</b><i> × </i><b className={styles.factorB}>{term.right}</b>
              </span>
            ))}
            <i> = </i><b className={styles.factorResult}>{selectedCalculation}</b>
          </strong>
          <p><span className={styles.factorA}>Linha {selectedRow + 1} de A</span> · <span className={styles.factorB}>coluna {selectedColumn + 1} de B</span></p>
        </div>
        <button className={styles.action} onClick={() => { setA(randomMatrix()); setB(randomMatrix()); setSelectedCell([0, 0]); }}>Gerar outras matrizes</button>
      </div>
    );
  }
  if (kind === "systems") {
    return (
      <div className={styles.panel}>
        <h3>Sistema de equações lineares</h3>
        {!matrixMode ? (
          <div className={styles.equationBox}>
            <p>2x + 3y = 8</p>
            <p>4x − y = 5</p>
            <small>Sistema de equações lineares original</small>
          </div>
        ) : (
          <div className={styles.equationBox}>
            <div className={styles.matrixNotation}>
              <span>[ 2&nbsp; 3 ]</span><span>[ x ]</span><span>[ 8 ]</span>
              <span>[ 4&nbsp; −1 ]</span><span>[ y ]</span><span>[ 5 ]</span>
            </div>
            <small>AX = B · coeficientes, incógnitas e termos independentes</small>
          </div>
        )}
        <button className={styles.action} onClick={() => setMatrixMode((value) => !value)}>
          Alternar para {matrixMode ? "sistema de equações" : "Matriz (AX = B)"}
        </button>
        <div className={styles.matrixExample}>
          <small>Exemplo de matriz 3 × 3</small>
          <div>{[[2, 1, 0], [1, 3, 2], [0, 2, 4]].flat().map((value, index) => <span key={index}>{value}</span>)}</div>
        </div>
      </div>
    );
  }

  if (kind === "gaussian") {
    const current = gaussianSteps[step];
    return (
      <div className={styles.panel}>
        <h3>Eliminação gaussiana · sistema e matriz aumentada</h3>
        <div className={styles.gaussianLayout}>
          <section className={styles.gaussianHalf}>
            <span className={styles.visualLabel}>SISTEMA LINEAR</span>
            <div className={styles.gaussianEquations}>
              {current.equations.map((line) => <p key={line}>{line}</p>)}
            </div>
          </section>
          <section className={styles.gaussianHalf}>
            <span className={styles.visualLabel}>MATRIZ AUMENTADA</span>
            <div className={styles.augmentedMatrix}>
              {current.matrix.map((row, i) => (
                <div key={i}>
                  {row.slice(0, 2).map((value, j) => <span key={j}>{value}</span>)}
                  <span className={styles.matrixDivider}>{row[2]}</span>
                </div>
              ))}
            </div>
            <small className={styles.rowOperation}>{current.operation}</small>
          </section>
          <section className={styles.gaussianExplanation}>
            <div>
              <span className={styles.visualLabel}>ETAPA {step + 1} DE {gaussianSteps.length}</span>
              <h4>{current.label}</h4>
              <p>{current.note}</p>
            </div>
            <div className={styles.stepActions}>
              <button className={styles.action} onClick={() => setStep((value) => (value + 1) % gaussianSteps.length)}>
                {step === gaussianSteps.length - 1 ? "Reiniciar exemplo" : "Próximo passo"}
              </button>
              <button className={styles.secondary} onClick={() => setStep(0)}>Recomeçar</button>
            </div>
          </section>
        </div>
      </div>
    );
  }

  const production = solveLeontief(demandAgriculture, demandIndustry);

  return (
    <div className={styles.panel}>
      <h3>Modelo de Leontief · dois setores interdependentes</h3>
      <div className={styles.leontiefIntro}>
        <p><b>A</b> registra quanto de cada insumo é necessário para produzir uma unidade de cada setor.</p>
        <p>Colunas representam o setor que produz; linhas representam o insumo utilizado.</p>
      </div>
      <div className={styles.leontiefGrid}>
        <section className={styles.coefficientSection}>
          <span className={styles.visualLabel}>MATRIZ DE COEFICIENTES TÉCNICOS (A)</span>
          <div className={styles.coefficientMatrix}>
            <span></span><b>Agricultura</b><b>Indústria</b>
            <b>Agricultura</b><span>0,20</span><span>0,10</span>
            <b>Indústria</b><span>0,30</span><span>0,20</span>
          </div>
          <p className={styles.matrixCaption}>Ex.: produzir 1 unidade industrial exige 0,10 de insumo agrícola e 0,20 de insumo industrial.</p>
        </section>
        <section className={styles.demandSection}>
          <span className={styles.visualLabel}>DEMANDA FINAL (D)</span>
          <label>
            Agricultura: <b>{demandAgriculture} mi</b>
            <input type="range" min="0" max="300" step="10" value={demandAgriculture} onChange={(e) => setDemandAgriculture(Number(e.target.value))} />
          </label>
          <label>
            Indústria: <b>{demandIndustry} mi</b>
            <input type="range" min="0" max="300" step="10" value={demandIndustry} onChange={(e) => setDemandIndustry(Number(e.target.value))} />
          </label>
        </section>
      </div>
      <div className={styles.leontiefFormula}>
        <span>MODELO</span>
        <strong>X = AX + D</strong>
        <small>Equivalente a X = (I − A)⁻¹D</small>
      </div>
      <div className={styles.productionResults}>
        <span className={styles.visualLabel}>PRODUÇÃO TOTAL NECESSÁRIA (X)</span>
        {production ? (
          <div>
            <article><small>Agricultura</small><strong>{production[0].toFixed(2)} mi</strong></article>
            <article><small>Indústria</small><strong>{production[1].toFixed(2)} mi</strong></article>
          </div>
        ) : (
          <p>Não é possível calcular: a matriz (I − A) é singular.</p>
        )}
      </div>
      <p className={styles.stepNote}>A produção total inclui a demanda final e os insumos necessários para que os próprios setores consigam produzir.</p>
    </div>
  );
}
