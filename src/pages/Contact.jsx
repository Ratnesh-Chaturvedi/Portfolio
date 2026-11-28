import React, { useState, useEffect } from "react";
import { motion as Motion } from "motion/react";
import { SOCIAL_LINKS } from "../assets/data/portfolioData";
import { Reveal, SectionHeader } from "../components/MotionPrimitives";

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        new Intl.DateTimeFormat("en-US", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        }).format(now)
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("chaturvediratnesh16@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section
      id="contact"
      style={{ borderColor: "var(--border)" }}
      className="relative w-full pt-12 sm:pt-16 pb-8 sky-footer-atmosphere border-t overflow-hidden"
    >
      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 space-y-8 sm:space-y-10">
        {/* Top Row: Editorial Headline + Direct Email CTA */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <SectionHeader
            title="Let's build something"
            accentWord="meaningful."
            description="Open to Full-Stack and AI Engineering roles, interesting collaborations, or a quick conversation about building products."
          />

          <Reveal delay={0.1} className="flex flex-wrap items-center gap-3">
            <Motion.a
              href="mailto:chaturvediratnesh16@gmail.com"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[var(--btn-bg)] hover:bg-[var(--accent)] text-[var(--btn-text)] hover:text-white text-sm font-medium transition-colors duration-200 shadow-[0_8px_24px_rgba(14,165,233,0.16)]"
            >
              <i className="ri-mail-send-line text-base" />
              <span>Say Hello via Email</span>
              <i className="ri-arrow-right-up-line text-sm" />
            </Motion.a>

            <Motion.button
              type="button"
              onClick={handleCopyEmail}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="glass-pill inline-flex items-center gap-2 px-5 py-3.5 rounded-full hover:bg-[var(--surface-hover)] text-[var(--text-primary)] text-sm font-medium transition-colors duration-200 cursor-pointer"
            >
              <i className={copied ? "ri-check-line text-emerald-500" : "ri-file-copy-line text-[var(--accent)]"} />
              <span>{copied ? "Email Copied" : "Copy Email"}</span>
            </Motion.button>
          </Reveal>
        </div>

        {/* Clean 3-Card Connection Grid */}
        <Reveal delay={0.14} className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Card 1: Direct Email */}
          <div className="glass-panel glass-panel-hover p-6 rounded-3xl flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                Direct Email
              </span>
              <i className="ri-mail-line text-base text-[var(--accent)]" />
            </div>

            <div>
              <a
                href="mailto:chaturvediratnesh16@gmail.com"
                className="font-headline font-semibold text-sm sm:text-base text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors break-all"
              >
                chaturvediratnesh16@gmail.com
              </a>
              <p className="text-xs text-[var(--text-secondary)] mt-1.5">
                Usually responds within 24 hours.
              </p>
            </div>
          </div>

          {/* Card 2: Location & Live IST Time */}
          <div className="glass-panel glass-panel-hover p-6 rounded-3xl flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                Location &amp; Time
              </span>
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
            </div>

            <div>
              <p className="font-headline font-semibold text-base text-[var(--text-primary)]">
                Ghaziabad / Delhi NCR, India
              </p>
              <p className="font-mono text-xs text-[var(--text-secondary)] mt-1.5">
                {currentTime ? `${currentTime} IST` : "UTC +5:30"}
              </p>
            </div>
          </div>

          {/* Card 3: Social Channels */}
          <div className="glass-panel glass-panel-hover p-6 rounded-3xl flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                Connect
              </span>
              <i className="ri-links-line text-base text-[var(--accent)]" />
            </div>

            <div className="flex flex-wrap gap-2">
              {SOCIAL_LINKS.map((item) => (
                <Motion.a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  whileHover={{ y: -2 }}
                  className="glass-pill inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full hover:bg-[#0284C7] hover:border-[#0284C7] text-[var(--text-primary)] hover:text-white text-xs font-medium transition-colors duration-200"
                >
                  <i className={`${item.icon} text-sm`} />
                  <span>{item.label}</span>
                  <i className="ri-arrow-right-up-line text-[11px] opacity-70" />
                </Motion.a>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Clean Minimal Footer */}
        <footer
          style={{ borderColor: "var(--border)" }}
          className="pt-6 border-t flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-[var(--text-secondary)]"
        >
          <div className="flex items-center gap-2 text-center sm:text-left">
            <span>&copy; {new Date().getFullYear()} Ratnesh Chaturvedi</span>
            <span className="hidden sm:inline">&bull;</span>
            <span className="hidden sm:inline">Crafted with React, Tailwind &amp; Motion</span>
          </div>

          <button
            type="button"
            onClick={handleScrollToTop}
            className="inline-flex items-center gap-1.5 text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors cursor-pointer py-1 group"
          >
            <span>Back to top</span>
            <i className="ri-arrow-up-line text-sm transition-transform group-hover:-translate-y-0.5" />
          </button>
        </footer>
      </div>
    </section>
  );
};

export default Contact;
