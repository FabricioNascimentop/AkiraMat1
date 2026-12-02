export type SlideBlock =
  | { type: "paragraph"; text: string }
  | { type: "equation"; expression: string; explanation?: string }
  | { type: "list"; items: string[] }
  | { type: "callout"; title: string; text: string };

export interface Slide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  accent?: string;
  blocks: SlideBlock[];
  visual?: "vectors" | "matrix" | "system" | "abstract";
}