import React, { useState, useEffect } from "react";
import {
  motion as Motion,
  AnimatePresence,
  useScroll,
  useSpring,
} from "motion/react";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Work" },
  { id: "about", label: "Experience" },
  { id: "skills", label: "Stack" },
  { id: "contact", label: "Contact" },
];

const Navbar = () => {
  const [activeId, setActiveId] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id),
    ).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-30% 0px -50% 0px",
        threshold: [0.1, 0.3, 0.6],
      },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (e, id) => {
    e?.preventDefault();
    setMobileOpen(false);
    if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      {/* Smooth top scroll indicator */}
      <Motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#2563EB] via-[#38BDF8] to-[#60A5FA] origin-left z-50 pointer-events-none"
      />

      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? "py-3 glass-light border-b border-[#111318]/[0.08] shadow-[0_4px_24px_rgba(17,19,24,0.04)]"
            : "py-5 bg-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex items-center justify-between">
          {/* Brand Wordmark */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, "home")}
            className="flex items-center gap-2.5 group"
          >
            <span className="w-8 h-8 rounded-xl bg-[#111318] text-white font-lemon text-xs flex items-center justify-center tracking-wider group-hover:bg-[#0EA5E9] transition-colors duration-300">
              RC
            </span>
            <div className="flex flex-col leading-none">
              <span className="font-display-tango font-bold text-sm text-[#111318] tracking-tight">
                Ratnesh Chaturvedi
              </span>
              <span className="font-lemon-regular text-[9px] text-[#767D8E] tracking-[0.16em] hidden sm:block mt-0.5">
                AI × FULL-STACK
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-1 p-1 rounded-full bg-white/80 border border-[#111318]/[0.08] shadow-[0_2px_10px_rgba(17,19,24,0.03)] backdrop-blur-md"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`relative px-4 py-1.5 rounded-full text-xs font-medium transition-colors duration-200 ${
                    isActive
                      ? "text-[#111318]"
                      : "text-[#5B606E] hover:text-[#111318]"
                  }`}
                >
                  {isActive && (
                    <Motion.span
                      layoutId="active-nav-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-[#EAF2FF] border border-[#0EA5E9]/20 -z-10"
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Desktop Right CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-2.5">
            <a
              href="/myresume.pdf"
              target="_blank"
              rel="noreferrer noopener"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium text-[#111318] bg-white hover:bg-[#EAF2FF] border border-[#111318]/[0.1] transition-all duration-200 shadow-[0_1px_4px_rgba(17,19,24,0.04)]"
            >
              <span>Resume</span>
              <i className="ri-arrow-right-up-line text-xs text-[#0EA5E9]" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="md:hidden w-9 h-9 rounded-full bg-white border border-[#111318]/[0.1] flex items-center justify-center text-[#111318] shadow-xs cursor-pointer"
            >
              <i
                className={
                  mobileOpen
                    ? "ri-close-line text-lg"
                    : "ri-menu-4-line text-lg"
                }
              />
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <Motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="md:hidden mx-4 mt-2.5 p-3 rounded-2xl bg-white/95 backdrop-blur-xl border border-[#111318]/[0.09] shadow-[0_16px_40px_rgba(17,19,24,0.08)]"
            >
              <div className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeId === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={(e) => handleNavClick(e, item.id)}
                      className={`px-3.5 py-2.5 rounded-xl text-sm font-medium flex items-center justify-between transition-colors ${
                        isActive
                          ? "bg-[#EAF2FF] text-[#111318]"
                          : "text-[#4B5162] hover:bg-[#F4F8FF]"
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#0EA5E9]" />}
                    </a>
                  );
                })}
                <div className="pt-2 mt-1 border-t border-[#111318]/[0.07]">
                  <a
                    href="/myresume.pdf"
                    target="_blank"
                    rel="noreferrer noopener"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#111318] text-white text-xs font-medium flex items-center justify-center gap-1.5"
                  >
                    <span>View Resume</span>
                    <i className="ri-arrow-right-up-line text-xs" />
                  </a>
                </div>
              </div>
            </Motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};

export default Navbar;
