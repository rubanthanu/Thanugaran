"use client";

import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const sections = ["Home", "Projects", "About", "Skills"];

function toggleTheme() {
  const root = document.documentElement;
  const theme = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = theme;
  try { localStorage.setItem("portfolio-theme", theme); } catch { /* Session only */ }
}

export function Navigation({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  const menu = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const targets = [...sections, "Contact"].map((name) =>
      document.getElementById(name.toLowerCase())!
    );
    const update = () => {
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const current = targets.filter(el => el.getBoundingClientRect().top <= window.innerHeight * 0.34).at(-1);
      setActive(atBottom ? "contact" : current?.id ?? "home");
    };
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && menu.current?.getAttribute("aria-expanded") === "true") {
        setMenuOpen(false);
        menu.current.focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
      update();
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("keydown", onEscape);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("keydown", onEscape);
    };
  }, []);

  return (
    <header className="site-header" onBlur={(e) => {
      if (!e.currentTarget.contains(e.relatedTarget)) setMenuOpen(false);
    }}>
      <div className="wrap header-content">
        <div className="flex" onClick={() => setMenuOpen(false)}>{children}</div>
        <div className="header-tools flex items-center">
          <button type="button" onClick={toggleTheme} className="icon-button theme-toggle">
            <span className="dark-option"><Moon size={20} /><span className="sr-only">Use dark theme</span></span>
            <span className="light-option"><Sun size={21} /><span className="sr-only">Use light theme</span></span>
          </button>
          <a href="#contact" className="ts-button contact-link" onClick={() => setMenuOpen(false)}>
            Get in touch <ArrowUpRight size={18} />
          </a>
          <button type="button" aria-controls="main-nav" aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen} ref={menu} className="icon-button menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
        <nav id="main-nav" aria-label="Main navigation" className={menuOpen ? "is-open" : ""}>
          {sections.map(section => {
            const id = section.toLowerCase();
            return (
              <a href={`#${id}`} key={id} aria-current={active === id ? "location" : undefined}
                onClick={() => setMenuOpen(false)}>{section}</a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
