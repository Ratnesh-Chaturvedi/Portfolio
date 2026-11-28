import React, { useEffect, useState } from "react";
import { motion as Motion, AnimatePresence } from "motion/react";

const TopBar = ({ theme = "light", onToggleTheme }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleScroll = (e, id) => {
    e?.preventDefault();
    if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const isDark = theme === "dark";

  return (
    <header
      style={
        scrolled
          ? {
              backgroundColor: "var(--glass-bg)",
              borderColor: "var(--glass-border)",
              boxShadow: "var(--glass-shadow)",
            }
          : undefined
      }
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? "py-2.5 sm:py-3 backdrop-blur-xl backdrop-saturate-150 border-b"
          : "py-4 sm:py-5 bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-6xl w-full mx-auto px-4 sm:px-8 flex items-center justify-between">
        <a
          href="#home"
          onClick={(e) => handleScroll(e, "home")}
          className="font-headline font-bold text-base sm:text-lg tracking-tight text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors"
        >
          Ratnesh<span className="text-[var(--accent)]">.</span>
        </a>

        <div className="flex items-center gap-1.5 sm:gap-2.5">
          {/* Dark / Light Theme Toggle Button */}
          <Motion.button
            type="button"
            onClick={onToggleTheme}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.94 }}
            aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
            title={isDark ? "Switch to light theme" : "Switch to dark theme"}
            className="glass-pill w-8 h-8 sm:w-9 sm:h-9 rounded-full hover:border-[var(--glass-hover-border)] text-[var(--text-primary)] flex items-center justify-center transition-colors cursor-pointer"
          >
            <AnimatePresence mode="wait" initial={false}>
              <Motion.i
                key={theme}
                initial={{ opacity: 0, rotate: -20, scale: 0.8 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 20, scale: 0.8 }}
                transition={{ duration: 0.18 }}
                className={
                  isDark
                    ? "ri-sun-line text-base text-[#FBBF24]"
                    : "ri-moon-clear-line text-base text-[var(--accent)]"
                }
              />
            </AnimatePresence>
          </Motion.button>

          <a
            href="/myresume.pdf"
            target="_blank"
            rel="noreferrer noopener"
            className="glass-pill inline-flex items-center gap-1 sm:gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full hover:bg-[var(--surface-hover)] text-[var(--text-primary)] text-[11px] sm:text-xs font-medium transition-colors"
          >
            <span>Resume</span>
            <i className="ri-arrow-right-up-line text-xs text-[var(--accent)]" />
          </a>

          <a
            href="#contact"
            onClick={(e) => handleScroll(e, "contact")}
            className="inline-flex items-center gap-1 sm:gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-[var(--btn-bg)] hover:bg-[var(--accent)] text-[var(--btn-text)] hover:text-white text-[11px] sm:text-xs font-medium transition-colors"
          >
            <span>Let&apos;s Talk</span>
            <i className="ri-arrow-right-up-line text-xs" />
          </a>
        </div>
      </div>
    </header>
  );
};

export default TopBar;
