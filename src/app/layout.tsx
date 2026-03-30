import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bruno Giraudo | Junior Full Stack Developer",
  description: "Portfolio de Bruno Giraudo, Junior Full Stack Developer especializado en React, Angular, Java, C# y más. Estudiante de Ingeniería en Sistemas en UTN, Córdoba, Argentina.",
  keywords: ["Bruno Giraudo", "Full Stack Developer", "React", "Angular", "Java", "Python", "UTN", "Córdoba", "Argentina"],
  authors: [{ name: "Bruno Giraudo" }],
  openGraph: {
    title: "Bruno Giraudo | Junior Full Stack Developer",
    description: "Portfolio profesional de Bruno Giraudo — Full Stack Developer.",
    type: "website",
    locale: "es_AR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bruno Giraudo | Junior Full Stack Developer",
    description: "Portfolio profesional de Bruno Giraudo — Full Stack Developer.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
