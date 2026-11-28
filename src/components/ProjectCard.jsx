import React from "react";
import { motion as Motion } from "motion/react";

const BrowserPreview = ({ project, aspectClass = "aspect-[16/10]" }) => {
  const targetUrl = project.liveDemo || project.codeDemo;

  const content = (
    <>
      {/* Subtle Ambient Glow Behind Window */}
      <div
        className="absolute -bottom-8 -right-8 w-44 h-44 rounded-full pointer-events-none opacity-45 group-hover/img:opacity-75 transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle, ${project.accentColor || "#0EA5E9"}33 0%, transparent 70%)`,
        }}
      />

      {/* Frosted Browser Window Frame */}
      <div
        style={{
          backgroundColor: "var(--browser-bg)",
          borderColor: "var(--glass-border)",
        }}
        className="relative w-full rounded-2xl border shadow-[0_14px_34px_rgba(15,23,42,0.10)] overflow-hidden backdrop-blur-md transition-transform duration-500 ease-out group-hover/img:-translate-y-0.5"
      >
        {/* Slim Chrome Header */}
        <div
          style={{ borderColor: "var(--border)" }}
          className="h-7 px-3 border-b flex items-center justify-between"
        >
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#FB7185]/70" />
            <span className="w-2 h-2 rounded-full bg-[#FBBF24]/70" />
            <span className="w-2 h-2 rounded-full bg-[#34D399]/70" />
          </div>
          <span className="font-mono text-[10px] text-[var(--text-muted)] truncate max-w-[160px]">
            {project.title.toLowerCase().replace(/\s+/g, "-")}.app
          </span>
          <span className="font-mono text-[10px] text-[var(--accent)] font-medium">
            {project.year}
          </span>
        </div>

        {/* Screenshot */}
        <div className={`relative w-full ${aspectClass} overflow-hidden bg-[var(--surface)]`}>
          <img
            src={project.projectImage}
            alt={project.title}
            loading="lazy"
            className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover/img:scale-[1.035]"
          />
        </div>
      </div>
    </>
  );

  if (targetUrl) {
    return (
      <a
        href={targetUrl}
        target="_blank"
        rel="noreferrer noopener"
        style={{ background: "var(--preview-mat)" }}
        className="group/img relative w-full h-full flex flex-col justify-center p-3.5 sm:p-5 text-left overflow-hidden"
        aria-label={`Open ${project.title}`}
      >
        {content}
      </a>
    );
  }

  return (
    <div
      style={{ background: "var(--preview-mat)" }}
      className="group/img relative w-full h-full flex flex-col justify-center p-3.5 sm:p-5 text-left overflow-hidden"
    >
      {content}
    </div>
  );
};

const ProjectCard = ({
  project,
  index,
  layoutVariant = "standard", // "featured" | "wide" | "compact" | "standard"
}) => {
  const skills = project.skills || [];
  const numLabel = String(index + 1).padStart(2, "0");

  if (layoutVariant === "featured") {
    return (
      <Motion.article
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ y: -3 }}
        className="group glass-panel glass-panel-hover rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12"
      >
        <div className="lg:col-span-7 flex">
          <BrowserPreview project={project} aspectClass="aspect-[16/10]" />
        </div>

        <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span
                style={{ backgroundColor: "var(--accent-soft)", color: "var(--accent-strong)" }}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-[11px] font-medium"
              >
                <span>{numLabel}</span>
                <span>·</span>
                <span>Featured · {project.category}</span>
              </span>
            </div>

            <div>
              <h3 className="font-headline font-bold text-2xl sm:text-3xl text-[var(--text-primary)] tracking-tight group-hover:text-[var(--accent)] transition-colors">
                {project.title}
              </h3>
              <p className="text-xs font-mono text-[var(--text-muted)] mt-1">
                {project.subtitle}
              </p>
              <p className="mt-3 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                {project.description}
              </p>
            </div>

            {project.highlights?.length > 0 && (
              <ul className="space-y-1.5 pt-1">
                {project.highlights.slice(0, 2).map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--text-secondary)]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] mt-1.5 shrink-0" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="space-y-4">
            <div className="flex flex-wrap gap-1.5">
              {skills.slice(0, 6).map((tech) => (
                <span
                  key={tech}
                  className="glass-pill inline-flex items-center px-2.5 py-1 rounded-lg text-[11px] font-medium text-[var(--text-primary)]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div
              style={{ borderColor: "var(--border)" }}
              className="pt-3 border-t flex items-center justify-between gap-3"
            >
              {project.codeDemo ? (
                <a
                  href={project.codeDemo}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="glass-pill inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full hover:bg-[#0284C7] hover:border-[#0284C7] text-[var(--text-primary)] hover:text-white text-xs font-medium transition-colors"
                >
                  <i className="ri-github-fill text-sm" />
                  <span>Code</span>
                </a>
              ) : (
                <span />
              )}

              {project.liveDemo && (
                <a
                  href={project.liveDemo}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[var(--btn-bg)] hover:bg-[var(--accent)] text-[var(--btn-text)] hover:text-white text-xs font-medium transition-colors"
                >
                  <span>Live Demo</span>
                  <i className="ri-arrow-right-up-line text-xs" />
                </a>
              )}
            </div>
          </div>
        </div>
      </Motion.article>
    );
  }

  const isWide = layoutVariant === "wide";
  const isCompact = layoutVariant === "compact";

  return (
    <Motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.2), ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4 }}
      className="group glass-panel glass-panel-hover rounded-3xl overflow-hidden flex flex-col h-full"
    >
      <div className="shrink-0">
        <BrowserPreview
          project={project}
          aspectClass={isWide ? "aspect-[16/9]" : "aspect-[16/10]"}
        />
      </div>

      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-center justify-between gap-2 mb-2.5">
            <span
              style={{ backgroundColor: "var(--accent-soft)", color: "var(--accent-strong)" }}
              className="font-mono text-[10.5px] font-medium px-2.5 py-0.5 rounded-full"
            >
              {numLabel} · {project.category}
            </span>
          </div>

          <h3 className={`font-headline font-bold tracking-tight text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors ${isCompact ? "text-lg" : "text-lg sm:text-xl"}`}>
            {project.title}
          </h3>
          <p className="text-xs font-mono text-[var(--text-muted)] mt-0.5">
            {project.subtitle}
          </p>

          <p className={`mt-2.5 text-sm text-[var(--text-secondary)] leading-relaxed ${isCompact ? "line-clamp-2" : "line-clamp-3"}`}>
            {project.description}
          </p>

          {isWide && project.highlights?.[0] && (
            <div className="mt-3 flex items-start gap-2 text-xs text-[var(--text-secondary)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] mt-1.5 shrink-0" />
              <span className="leading-relaxed">{project.highlights[0]}</span>
            </div>
          )}
        </div>

        <div className="space-y-3.5 pt-1">
          <div className="flex flex-wrap gap-1.5">
            {skills.slice(0, isCompact ? 3 : 5).map((tech) => (
              <span
                key={tech}
                className="glass-pill inline-flex items-center px-2.5 py-1 rounded-lg text-[11px] font-medium text-[var(--text-primary)]"
              >
                {tech}
              </span>
            ))}
            {skills.length > (isCompact ? 3 : 5) && (
              <span className="glass-pill inline-flex items-center px-2 py-1 rounded-lg text-[11px] font-mono text-[var(--text-muted)]">
                +{skills.length - (isCompact ? 3 : 5)}
              </span>
            )}
          </div>

          <div
            style={{ borderColor: "var(--border)" }}
            className="pt-3 border-t flex items-center justify-between gap-3"
          >
            {project.codeDemo ? (
              <a
                href={project.codeDemo}
                target="_blank"
                rel="noreferrer noopener"
                className="glass-pill inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full hover:bg-[#0284C7] hover:border-[#0284C7] text-[var(--text-primary)] hover:text-white text-xs font-medium transition-colors duration-200"
              >
                <i className="ri-github-fill text-sm" />
                <span>Code</span>
              </a>
            ) : (
              <span />
            )}

            {project.liveDemo && (
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[var(--btn-bg)] hover:bg-[var(--accent)] text-[var(--btn-text)] hover:text-white text-xs font-medium transition-colors duration-200"
              >
                <span>Live</span>
                <i className="ri-arrow-right-up-line text-xs" />
              </a>
            )}
          </div>
        </div>
      </div>
    </Motion.article>
  );
};

export default ProjectCard;
