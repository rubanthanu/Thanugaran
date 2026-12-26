import type { Metadata } from "next";
import localFont from "next/font/local";
import "@fontsource/mrs-saint-delafield/latin-400.css";
import "./globals.css";

const instrument = localFont({
  src: "../public/fonts/instrument-sans.woff2",
  variable: "--font-instrument",
  weight: "400 700",
});

const jost = localFont({
  src: "../public/fonts/jost.woff2",
  variable: "--font-jost",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Thanaruban Thanugaran — Full-Stack Developer",
  description: "Full-stack web developer based in Sri Lanka. Explore MedSync, TaskFlow, and my work with React, Next.js, PHP, and SQL.",
  icons: { icon: "/favicon.svg" },
};

const loadTheme = `try {
  if (localStorage.getItem("portfolio-theme") === "dark") document.documentElement.dataset.theme = "dark";
} catch {}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${instrument.variable} ${jost.variable}`} suppressHydrationWarning>
      <body>
        <script id="theme-init" dangerouslySetInnerHTML={{ __html: loadTheme }} />
        {children}
      </body>
    </html>
  );
}
