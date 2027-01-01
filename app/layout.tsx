import type { Metadata } from "next";
import localFont from "next/font/local";
import { author, homeDescription, pageMetadata, site } from "./seo";
import { Reveals } from "./reveals";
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
  metadataBase: site,
  authors: [{ name: author }],
  creator: author,
  ...pageMetadata({
    title: `${author} — Full-Stack Developer`,
    description: homeDescription,
    path: "/",
    image: "portfolio",
    alt: `${author}, full-stack developer in Sri Lanka`,
  }),
  icons: {
    icon: [
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon.svg", sizes: "any", type: "image/svg+xml" },
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
  },
};

const loadTheme = `try {
  if (localStorage.getItem("portfolio-theme") === "dark") document.documentElement.dataset.theme = "dark";
} catch {}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${instrument.variable} ${jost.variable}`} suppressHydrationWarning>
      <body>
        <script id="theme-init" dangerouslySetInnerHTML={{ __html: loadTheme }} />
        {children}
        <Reveals />
      </body>
    </html>
  );
}
