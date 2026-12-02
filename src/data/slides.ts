import type { Slide } from "@/types/slide";

export const slides: Slide[] = [
  {
    id: "introducao",
    eyebrow: "ÁLGEBRA LINEAR · 01",
    title: "Pensar em espaços,\ntransformar dimensões.",
    subtitle: "Uma introdução visual aos conceitos que estruturam a Álgebra Linear.",
    visual: "abstract",
    blocks: [
      { type: "paragraph", text: "A Álgebra Linear estuda vetores, espaços vetoriais e transformações lineares. Ela oferece uma linguagem para descrever relações entre grandezas e problemas com muitas variáveis." },
      { type: "callout", title: "Ideia central", text: "Em vez de observar números isolados, estudamos estruturas e as relações entre eles." }
    ]
  },
  {
    id: "vetores",
    eyebrow: "FUNDAMENTOS · 02",
    title: "Vetores: direção,\nsentido e magnitude.",
    subtitle: "Um vetor representa uma quantidade que possui módulo e orientação.",
    visual: "vectors",
    blocks: [
      { type: "equation", expression: "v = (x, y)", explanation: "No plano, um vetor pode ser representado por um par ordenado." },
      { type: "list", items: ["Soma: combinamos deslocamentos.", "Multiplicação escalar: alteramos o comprimento e, se negativo, o sentido.", "Combinação linear: construímos vetores a partir de outros."] }
    ]
  },
  {
    id: "matrizes",
    eyebrow: "FERRAMENTAS · 03",
    title: "Matrizes organizam\nrelações.",
    subtitle: "Uma matriz é uma estrutura retangular de elementos organizada em linhas e colunas.",
    visual: "matrix",
    blocks: [
      { type: "equation", expression: "A = [ aᵢⱼ ]", explanation: "Cada elemento ocupa uma posição definida por linha i e coluna j." },
      { type: "callout", title: "Por que importa?", text: "Matrizes representam sistemas lineares, transformações geométricas, dados e modelos quantitativos." }
    ]
  },
  {
    id: "sistemas",
    eyebrow: "APLICAÇÕES · 04",
    title: "Sistemas lineares\ne suas soluções.",
    subtitle: "Várias equações podem ser analisadas em conjunto para encontrar valores compatíveis.",
    visual: "system",
    blocks: [
      { type: "equation", expression: "Ax = b", explanation: "A forma matricial reúne coeficientes, incógnitas e termos independentes." },
      { type: "list", items: ["Uma solução: sistema possível e determinado.", "Infinitas soluções: equações dependentes.", "Nenhuma solução: condições incompatíveis."] }
    ]
  },
  {
    id: "proximos-passos",
    eyebrow: "CONTINUIDADE · 05",
    title: "O próximo passo\né explorar conexões.",
    subtitle: "A base construída aqui se expande para novas ideias e aplicações.",
    visual: "abstract",
    blocks: [
      { type: "paragraph", text: "Espaços vetoriais, bases, dimensão, determinantes e autovalores aprofundam o estudo e conectam a Álgebra Linear a diferentes áreas." },
      { type: "callout", title: "Aprendizagem modular", text: "Cada tópico pode se tornar uma nova sequência de slides, mantendo a mesma estrutura de navegação." }
    ]
  }
];