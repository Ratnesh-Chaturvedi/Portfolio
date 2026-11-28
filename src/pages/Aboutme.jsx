import React from "react";
import { motion as Motion } from "motion/react";
import {
  EXPERIENCE_DATA,
  EDUCATION_DATA,
  ACHIEVEMENTS_DATA,
  ENGINEERING_PILLARS,
} from "../assets/data/portfolioData";
import { Reveal, SectionHeader } from "../components/MotionPrimitives";

const Aboutme = () => {
  return (
    <section
      id="about"
      style={{ borderColor: "var(--border)" }}
      className="relative w-full py-12 sm:py-16 sky-section-atmosphere border-t"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-10 sm:space-y-12">
        {/* Section Header + Resume Link */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHeader
            title="Engineering with"
            accentWord="clarity."
            description="Combining strong algorithmic foundations with practical AI engineering and clean full-stack architecture."
          />

          <Reveal delay={0.1}>
            <a
              href="/myresume.pdf"
              target="_blank"
              rel="noreferrer noopener"
              className="glass-pill inline-flex items-center gap-2 px-5 py-2.5 rounded-full hover:bg-[#0284C7] hover:border-[#0284C7] text-[var(--text-primary)] hover:text-white text-xs sm:text-sm font-medium transition-colors duration-200 shadow-xs self-start"
            >
              <i className="ri-file-text-line text-sm" />
              <span>Download Resume</span>
              <i className="ri-arrow-right-up-line text-sm" />
            </a>
          </Reveal>
        </div>

        {/* Work Experience Card */}
        <div className="space-y-4">
          <Reveal>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
              Work Experience
            </h3>
          </Reveal>

          {EXPERIENCE_DATA.map((exp) => (
            <Reveal key={exp.company} delay={0.05}>
              <div className="glass-panel glass-panel-hover p-6 sm:p-8 rounded-3xl">
                <div
                  style={{ borderColor: "var(--border)" }}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 border-b"
                >
                  <div>
                    <h4 className="font-headline font-bold text-xl sm:text-2xl text-[var(--text-primary)] tracking-tight">
                      {exp.role}
                    </h4>
                    <p className="text-sm font-medium text-[var(--accent)] mt-0.5">
                      {exp.company} ·{" "}
                      <span className="text-[var(--text-secondary)] font-normal">{exp.location}</span>
                    </p>
                  </div>

                  <span className="glass-pill inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-xs text-[var(--text-secondary)] self-start sm:self-auto">
                    <i className="ri-calendar-line text-xs text-[var(--accent)]" />
                    {exp.period}
                  </span>
                </div>

                <p className="mt-5 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                  {exp.summary}
                </p>

                <ul className="mt-4 space-y-2.5">
                  {exp.bullets.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-[var(--text-secondary)]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] mt-2 shrink-0" />
                      <span className="leading-relaxed">{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {exp.stack.map((tech) => (
                    <span
                      key={tech}
                      className="glass-pill px-3 py-1 rounded-full font-mono text-[11px] text-[var(--text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* 3 Engineering Pillars */}
        <div className="space-y-4">
          <Reveal>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
              How I Build
            </h3>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {ENGINEERING_PILLARS.map((pillar, idx) => (
              <Reveal key={pillar.num} delay={idx * 0.07}>
                <Motion.div
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.25 }}
                  className="glass-panel glass-panel-hover h-full p-6 rounded-3xl flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span
                        style={{ backgroundColor: "var(--accent-soft)", color: "var(--accent)" }}
                        className="w-10 h-10 rounded-2xl flex items-center justify-center text-lg"
                      >
                        <i className={pillar.icon} />
                      </span>
                      <span className="font-mono text-xs text-[var(--text-muted)]">{pillar.num}</span>
                    </div>
                    <h4 className="font-headline font-bold text-lg text-[var(--text-primary)]">
                      {pillar.title}
                    </h4>
                    <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </Motion.div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Education & Achievements Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Education */}
          <div className="lg:col-span-5 space-y-4">
            <Reveal>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                Education
              </h3>
            </Reveal>

            <div className="space-y-4">
              {EDUCATION_DATA.map((edu, idx) => (
                <Reveal key={edu.degree} delay={idx * 0.08}>
                  <div className="glass-panel glass-panel-hover p-5 sm:p-6 rounded-2xl">
                    <span className="font-mono text-[11px] text-[var(--accent)] font-medium">
                      {edu.period}
                    </span>
                    <h4 className="font-headline font-bold text-base sm:text-lg text-[var(--text-primary)] mt-1">
                      {edu.degree}
                    </h4>
                    <p className="text-sm text-[var(--text-secondary)] mt-1">{edu.institution}</p>
                    <div
                      style={{ borderColor: "var(--border)" }}
                      className="mt-3 pt-3 border-t flex items-center justify-between gap-2 text-xs font-mono text-[var(--text-muted)]"
                    >
                      <span>{edu.score}</span>
                      <span>{edu.location}</span>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div className="lg:col-span-7 space-y-4">
            <Reveal>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                Achievements &amp; Recognition
              </h3>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {ACHIEVEMENTS_DATA.map((item, idx) => (
                <Reveal
                  key={item.title}
                  delay={idx * 0.06}
                  className={idx === 2 ? "sm:col-span-2" : ""}
                >
                  <Motion.div
                    whileHover={{ y: -2 }}
                    className="glass-panel glass-panel-hover h-full p-5 rounded-2xl flex flex-col gap-2.5"
                  >
                    <div
                      style={{ backgroundColor: "var(--accent-soft)", color: "var(--accent)" }}
                      className="w-9 h-9 rounded-xl flex items-center justify-center text-base"
                    >
                      <i className={item.icon} />
                    </div>
                    <h4 className="font-headline font-semibold text-sm sm:text-base text-[var(--text-primary)]">
                      {item.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                      {item.detail}
                    </p>
                  </Motion.div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Aboutme;
