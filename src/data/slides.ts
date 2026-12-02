import type { Slide } from "@/types/slide";

export const slides: Slide[] = [
  {
    id: "abertura",
    eyebrow: "APRESENTAÇÃO INTERATIVA",
    title: "Desvendando a Álgebra Linear",
    subtitle: "Álgebra linear + economia. De estruturas matriciais fundamentais a modelos econômicos globais. Navegue pelos capítulos e explore as ferramentas interativas.",
    visual: "intro"
  },
  {
    id: "matrizes",
    eyebrow: "CAPÍTULO 1",
    title: "Matrizes",
    section: "1.1 & 1.2",
    subtitle: "Conceito, elementos, linhas, colunas e dimensões (m × n).",
    question: "Como representar vários números de maneira organizada?",
    visual: "dimension"
  },
  {
    id: "operacoes",
    eyebrow: "CAPÍTULO 2",
    title: "Operações com Matrizes",
    section: "2.1 & 2.2",
    subtitle: "Soma elementar, multiplicação matricial e inversão de matrizes.",
    question: "Como operar matematicamente com essas estruturas?",
    visual: "addition"
  },
  {
    id: "sistemas",
    eyebrow: "CAPÍTULO 3",
    title: "Sistemas Lineares",
    section: "3.1 & 3.2",
    subtitle: "Equações lineares e representação compacta em forma matricial (AX = B).",
    question: "Como representar várias equações simultaneamente?",
    visual: "systems"
  },
  {
    id: "gauss",
    eyebrow: "CAPÍTULO 4",
    title: "Eliminação Gaussiana",
    section: "4.1",
    subtitle: "Resolução de sistemas lineares por operações elementares, acompanhando cada transformação nas equações.",
    question: "Como encontrar as incógnitas de um sistema de forma organizada?",
    visual: "gaussian"
  },
  {
    id: "leontief",
    eyebrow: "CAPÍTULO 5",
    title: "Matriz Insumo-Produto",
    section: "5.1 & 5.2",
    subtitle: "Coeficientes técnicos, modelo de Leontief (I − A)⁻¹ e aplicações macroeconômicas.",
    question: "Como utilizar tudo isso para resolver um problema econômico?",
    visual: "leontief"
  }
];