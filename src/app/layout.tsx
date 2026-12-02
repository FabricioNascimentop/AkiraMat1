import type { Metadata } from "next";
import "./globals.scss";

export const metadata: Metadata = {
  title: "Akira Mat | Álgebra Linear",
  description: "Uma apresentação visual e modular para aprender Álgebra Linear."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}