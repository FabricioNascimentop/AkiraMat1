export type VisualKind =
  | "intro"
  | "dimension"
  | "addition"
  | "multiplication"
  | "systems"
  | "gaussian"
  | "leontief";

export interface Slide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  question?: string;
  section?: string;
  visual: VisualKind;
}
