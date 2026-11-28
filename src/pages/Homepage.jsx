import React, { useEffect, useState } from "react";
import { motion as Motion, AnimatePresence } from "motion/react";
import { SOCIAL_LINKS } from "../assets/data/portfolioData";

const EASE_SMOOTH = [0.22, 1, 0.36, 1];
const WORDS = [
  "digital",
  "intelligent",
  "interactive",
  "scalable",
  "thoughtful",
];

const Homepage = () => {
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % WORDS.length);
    }, 2600);
    return () => clearInterval(timer);
  }, []);

  const scrollToSection = (e, id) => {
    e?.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="home"
      className="relative w-full min-h-[100svh] sky-hero-atmosphere text-[var(--text-primary)] overflow-hidden flex flex-col pt-20 sm:pt-28 pb-7 sm:pb-12"
    >
      {/* Subtle architectural grid */}
      <div
        className="absolute inset-0 light-hairline-grid pointer-events-none"
        style={{
          maskImage:
            "radial-gradient(ellipse 75% 65% at 50% 40%, black 25%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 75% 65% at 50% 40%, black 25%, transparent 100%)",
        }}
      />

      {/* Main Hero Content */}
      <div className="relative z-10 flex-1 max-w-6xl w-full mx-auto px-5 sm:px-8 flex flex-col justify-evenly sm:justify-center py-4 sm:py-8">
        {/* Glass Status Pill */}
        <Motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_SMOOTH }}
          className="glass-pill self-start inline-flex items-center gap-2 sm:gap-2.5 px-3 sm:px-3.5 py-1.5 rounded-full shadow-[var(--glass-shadow)] sm:mb-7 max-w-full"
        >
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span className="font-mono text-[9px] sm:text-[11px] uppercase tracking-[0.06em] sm:tracking-[0.16em] text-[var(--text-secondary)] font-medium whitespace-nowrap truncate">
            Open to Software &amp; AI Roles · Delhi NCR
          </span>
        </Motion.div>

        {/* Headline + Subtitle Group */}
        <div>
          <Motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: EASE_SMOOTH }}
            style={{ fontSize: "clamp(2.2rem, 7.6vw, 4.9rem)" }}
            className="font-headline font-bold tracking-[-0.03em] text-[var(--text-primary)] leading-[1.1] sm:leading-[1.08] max-w-5xl"
          >
            <span className="block">Designing, building,</span>
            <span className="block mt-1">
              <span>and shipping</span>
              <span className="hidden sm:inline">&nbsp;</span>
              <Motion.span
                layout
                transition={{ duration: 0.5, ease: EASE_SMOOTH }}
                className="relative flex sm:inline-flex items-baseline overflow-hidden h-[1.18em] sm:-my-[0.09em] mt-1 sm:mt-0 align-baseline"
              >
                <AnimatePresence mode="popLayout" initial={false}>
                  <Motion.span
                    key={WORDS[wordIndex]}
                    initial={{ y: "90%", opacity: 0, filter: "blur(6px)" }}
                    animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
                    exit={{ y: "-90%", opacity: 0, filter: "blur(6px)" }}
                    transition={{ duration: 0.5, ease: EASE_SMOOTH }}
                    className="font-editorial italic font-normal text-[1.14em] tracking-normal gradient-text-cool pr-2 inline-block whitespace-nowrap"
                  >
                    {WORDS[wordIndex]}
                  </Motion.span>
                </AnimatePresence>
              </Motion.span>
            </span>
            <span className="block mt-1">
              experiences<span className="text-[var(--accent)]">.</span>
            </span>
          </Motion.h1>

          {/* Subtitle */}
          <Motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: EASE_SMOOTH }}
            className="mt-5 sm:mt-6 text-[15px] sm:text-lg text-[var(--text-secondary)] max-w-xl leading-relaxed"
          >
            Hi, I&apos;m{" "}
            <span className="font-semibold text-[var(--text-primary)]">
              Ratnesh Chaturvedi
            </span>{" "}
            — a curious developer &amp; AI engineer exploring ideas through
            clean code, RAG pipelines, and thoughtful web products.
          </Motion.p>
        </div>

        {/* CTAs & Social Pills */}
        <Motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.24, ease: EASE_SMOOTH }}
          className="sm:mt-10 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-4"
        >
          <div className="flex flex-wrap items-center gap-3">
            <Motion.a
              href="#projects"
              onClick={(e) => scrollToSection(e, "projects")}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 rounded-full bg-[var(--btn-bg)] hover:bg-[var(--accent)] text-[var(--btn-text)] hover:text-white text-xs sm:text-sm font-medium transition-colors duration-200 shadow-[0_8px_24px_rgba(14,165,233,0.16)]"
            >
              <span>Explore Work</span>
              <i className="ri-arrow-right-up-line text-sm" />
            </Motion.a>

            <Motion.a
              href="#about"
              onClick={(e) => scrollToSection(e, "about")}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="glass-pill inline-flex items-center gap-2 px-5 sm:px-6 py-3 rounded-full hover:bg-[var(--surface-hover)] text-[var(--text-primary)] text-xs sm:text-sm font-medium transition-colors duration-200"
            >
              <span>Experience &amp; About</span>
              <i className="ri-arrow-down-line text-sm text-[var(--text-muted)]" />
            </Motion.a>
          </div>

          <div className="flex items-center gap-2.5 sm:ml-2">
            {SOCIAL_LINKS.map((item) => (
              <Motion.a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={item.label}
                title={item.label}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="glass-pill w-10 h-10 rounded-full hover:bg-[#0284C7] hover:border-[#0284C7] text-[var(--text-secondary)] hover:text-white flex items-center justify-center transition-colors duration-200 shadow-xs"
              >
                <i className={`${item.icon} text-base`} />
              </Motion.a>
            ))}
            <Motion.a
              href="mailto:chaturvediratnesh16@gmail.com"
              aria-label="Send email"
              title="chaturvediratnesh16@gmail.com"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="glass-pill w-10 h-10 rounded-full hover:bg-[#0284C7] hover:border-[#0284C7] text-[var(--text-secondary)] hover:text-white flex items-center justify-center transition-colors duration-200 shadow-xs"
            >
              <i className="ri-mail-line text-base" />
            </Motion.a>
          </div>
        </Motion.div>
      </div>
    </section>
  );
};

export default Homepage;
