import React, { useEffect } from "react";
import { motion as Motion, AnimatePresence } from "motion/react";

const ProjectModal = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <Motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          style={{ backgroundColor: "var(--modal-backdrop)" }}
          className="fixed inset-0 z-50 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
        >
          <Motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: "var(--glass-bg-strong)",
              borderColor: "var(--glass-border)",
            }}
            className="w-full max-w-2xl rounded-3xl border backdrop-blur-2xl shadow-[0_28px_80px_rgba(15,23,42,0.28)] overflow-hidden my-auto"
          >
            {/* Preview Image */}
            <div style={{ background: "var(--preview-mat)" }} className="relative aspect-[16/9] w-full overflow-hidden">
              <img
                src={project.projectImage}
                alt={project.title}
                className="w-full h-full object-cover object-top"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="glass-pill absolute top-4 right-4 w-9 h-9 rounded-full hover:bg-[#0284C7] hover:border-[#0284C7] text-[var(--text-primary)] hover:text-white flex items-center justify-center shadow-sm transition-colors cursor-pointer"
              >
                <i className="ri-close-line text-lg" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  style={{ backgroundColor: "var(--accent-soft)", color: "var(--accent-strong)" }}
                  className="px-3 py-1 rounded-full font-mono text-[11px] font-medium"
                >
                  {project.category} · {project.year}
                </span>
              </div>

              <div>
                <h3 className="font-headline font-bold text-2xl sm:text-3xl text-[var(--text-primary)] tracking-tight">
                  {project.title}
                </h3>
                <p className="text-sm font-mono text-[var(--text-muted)] mt-1">
                  {project.subtitle}
                </p>
                <p className="mt-3 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                  {project.description}
                </p>
              </div>

              {project.highlights?.length > 0 && (
                <div className="space-y-2 pt-1">
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                    Key Engineering Highlights
                  </h4>
                  <ul className="space-y-2">
                    {project.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] mt-2 shrink-0" />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Full Stack */}
              <div className="space-y-2">
                <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {(project.skills || []).map((tech) => (
                    <span
                      key={tech}
                      className="glass-pill inline-flex items-center px-3 py-1.5 rounded-xl text-xs font-medium text-[var(--text-primary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Footer Actions */}
              <div
                style={{ borderColor: "var(--border)" }}
                className="pt-4 border-t flex flex-wrap items-center justify-end gap-3"
              >
                {project.codeDemo && (
                  <a
                    href={project.codeDemo}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="glass-pill inline-flex items-center gap-2 px-4 py-2.5 rounded-full hover:bg-[var(--surface-hover)] text-xs font-medium text-[var(--text-primary)] transition-colors"
                  >
                    <i className="ri-github-fill text-sm" />
                    <span>View Code</span>
                  </a>
                )}
                {project.liveDemo && (
                  <a
                    href={project.liveDemo}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--btn-bg)] hover:bg-[var(--accent)] text-xs font-medium text-[var(--btn-text)] hover:text-white transition-colors"
                  >
                    <span>Visit Live Demo</span>
                    <i className="ri-arrow-right-up-line text-sm" />
                  </a>
                )}
              </div>
            </div>
          </Motion.div>
        </Motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;
