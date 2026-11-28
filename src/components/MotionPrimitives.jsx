import React from "react";
import { motion as Motion } from "motion/react";

const EASE_SMOOTH = [0.22, 1, 0.36, 1];

/**
 * Clean vertical fade + rise entrance on scroll into view.
 */
export const Reveal = ({
  children,
  delay = 0,
  duration = 0.55,
  y = 18,
  className = "",
}) => {
  return (
    <Motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration, delay, ease: EASE_SMOOTH }}
      className={className}
    >
      {children}
    </Motion.div>
  );
};

/**
 * Clean section header lockup used across sections for visual consistency.
 */
export const SectionHeader = ({
  title,
  accentWord,
  description,
  className = "",
}) => {
  return (
    <Reveal className={`max-w-2xl ${className}`}>
      <h2 className="font-headline font-bold tracking-tight text-3xl sm:text-4xl md:text-[2.75rem] text-[var(--text-primary)] leading-[1.12] text-balance">
        <span>{title}</span>
        {accentWord && (
          <>
            <span className="hidden sm:inline"> </span>
            <span className="block sm:inline font-editorial italic font-normal text-[1.12em] gradient-text-cool pr-1 mt-0.5 sm:mt-0">
              {accentWord}
            </span>
          </>
        )}
      </h2>

      {description && (
        <p className="mt-3 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
          {description}
        </p>
      )}
    </Reveal>
  );
};
