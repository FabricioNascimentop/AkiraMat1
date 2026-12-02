import type { Slide } from "@/types/slide";

export const slides: Slide[] = [
  {
    id: "abertura",
    eyebrow: "APRESENTAÇÃO INTERATIVA",
    title: "Desvendando a Álgebra Linear",
    // TEXTO EDITÁVEL MANUALMENTE: apresentação de abertura.
    subtitle:
      "Álgebra linear + economia. De estruturas matriciais fundamentais a modelos econômicos globais. Navegue pelos capítulos e explore as ferramentas interativas.",
    visual: "intro",
  },
  {
    id: "matrizes",
    eyebrow: "CAPÍTULO 1",
    title: "Matrizes",
    section: "1.1 & 1.2",
    // TEXTO EDITÁVEL MANUALMENTE: conceito e pergunta do capítulo.
    subtitle: "Conceito, elementos, linhas, colunas e dimensões (m × n).",
    question: "Como representar vários números de maneira organizada?",
    visual: "dimension",
  },
  {
    id: "operacoes",
    eyebrow: "CAPÍTULO 2",
    title: "Operações com Matrizes",
    section: "2.1",
    // TEXTO EDITÁVEL MANUALMENTE: introdução à soma de matrizes.
    subtitle:
      "A soma de matrizes acontece elemento a elemento, desde que as duas matrizes tenham a mesma dimensão.",
    question: "Como combinar duas matrizes sem perder a posição de cada elemento?",
    visual: "addition",
  },
  {
    id: "multiplicacao",
    eyebrow: "CAPÍTULO 2",
    title: "Multiplicação de Matrizes",
    section: "2.2",
    // TEXTO EDITÁVEL MANUALMENTE: conceito de multiplicação matricial.
    subtitle:
      "Na multiplicação, cada elemento do resultado é obtido pelo produto escalar de uma linha da primeira matriz por uma coluna da segunda. O número de colunas de A deve ser igual ao número de linhas de B.",
    question: "Como a combinação de linhas e colunas produz uma nova matriz?",
    visual: "multiplication",
  },
  {
    id: "sistemas",
    eyebrow: "CAPÍTULO 3",
    title: "Sistemas Lineares",
    section: "3.1 & 3.2",
    // TEXTO EDITÁVEL MANUALMENTE: sistema linear e forma matricial.
    subtitle:
      "Um sistema linear reúne equações que compartilham as mesmas incógnitas. Na forma matricial, seus coeficientes são organizados em AX = B.",
    question: "Como representar várias equações simultaneamente?",
    visual: "systems",
  },
  {
    id: "gauss",
    eyebrow: "CAPÍTULO 4",
    title: "Eliminação Gaussiana",
    section: "4.1",
    // TEXTO EDITÁVEL MANUALMENTE: introdução ao método.
    subtitle:
      "Operações elementares transformam o sistema em uma forma escalonada equivalente, mais simples de resolver.",
    question: "Como encontrar as incógnitas de um sistema de forma organizada?",
    visual: "gaussian",
  },
  {
    id: "leontief",
    eyebrow: "CAPÍTULO 5",
    title: "Matriz Insumo-Produto",
    section: "5.1 & 5.2",
    // TEXTO EDITÁVEL MANUALMENTE: conexão entre álgebra linear e economia.
    subtitle:
      "Uma economia é formada por setores interdependentes. Para produzir, cada setor compra insumos de outros setores: a matriz de coeficientes técnicos registra essas relações. No modelo de Leontief, a produção precisa atender tanto à demanda final quanto à demanda intermediária gerada pela própria produção.",
    question:
      "Quanto cada setor precisa produzir para atender à demanda final sem ignorar os insumos que a economia consome?",
    visual: "leontief",
  },
];
