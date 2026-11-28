import React from "react";
import { motion as Motion } from "motion/react";
import { SKILL_GROUPS } from "../assets/data/portfolioData";
import { Reveal, SectionHeader } from "../components/MotionPrimitives";

const Skillpage = () => {
  return (
    <section
      id="skills"
      style={{ borderColor: "var(--border)" }}
      className="relative w-full py-12 sm:py-16 sky-section-white border-t"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-8 sm:space-y-9">
        <SectionHeader
          title="Tools &amp; technologies I"
          accentWord="ship with."
          description="A clean overview of my daily engineering toolkit across AI pipelines, full-stack web apps, and motion UI."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SKILL_GROUPS.map((group, groupIdx) => (
            <Reveal key={group.title} delay={groupIdx * 0.06}>
              <div className="glass-panel glass-panel-hover h-full p-6 sm:p-7 rounded-3xl flex flex-col justify-between gap-6">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: group.accent }}
                    />
                    <h3 className="font-headline font-bold text-lg sm:text-xl text-[var(--text-primary)]">
                      {group.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1 pl-5">
                    {group.subtitle}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {group.items.map((skill) => (
                    <Motion.div
                      key={skill.name}
                      whileHover={{ y: -2, scale: 1.02 }}
                      transition={{ duration: 0.18 }}
                      className="glass-pill inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium text-[var(--text-primary)] shadow-xs"
                    >
                      <img
                        src={skill.icon}
                        alt=""
                        className="w-4 h-4 sm:w-5 sm:h-5 object-contain rounded-xs shrink-0"
                      />
                      <span>{skill.name}</span>
                    </Motion.div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skillpage;
