import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Análisis y Seguimiento de un Curso de Moodle", template: "%s · Seguimiento Moodle" },
  description: "Analizá calificaciones, participación, accesos y señales de riesgo de tus cursos de Moodle.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es"><body>{children}</body></html>;
}
