import React from "react";
import projectData from "../assets/data/projectData";
import ProjectCard from "../components/ProjectCard";
import { SectionHeader } from "../components/MotionPrimitives";

const Project = () => {
  const featuredProject = projectData[0];
  const secondaryPair = projectData.slice(1, 3);
  const compactRow = projectData.slice(3);

  return (
    <section
      id="projects"
      style={{ borderColor: "var(--border)" }}
      className="relative w-full py-12 sm:py-16 sky-section-white border-t overflow-hidden"
    >
      {/* Subtle architectural grid behind bento showcase */}
      <div
        className="absolute inset-0 light-hairline-grid pointer-events-none opacity-65"
        style={{
          maskImage: "radial-gradient(ellipse 80% 70% at 50% 45%, black 20%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 80% 70% at 50% 45%, black 20%, transparent 100%)",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
        <div className="mb-8 sm:mb-9">
          <SectionHeader
            title="Projects built for"
            accentWord="real impact."
            description="A curated bento showcase of AI systems, real-time collaborative platforms, and interactive frontends."
          />
        </div>

        <div className="space-y-6">
          {/* Row 1: Flagship Featured Split Card */}
          {featuredProject && (
            <ProjectCard
              project={featuredProject}
              index={0}
              layoutVariant="featured"
            />
          )}

          {/* Row 2: Asymmetric 7/5 Editorial Pair */}
          {secondaryPair.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {secondaryPair[0] && (
                <div className="lg:col-span-7">
                  <ProjectCard
                    project={secondaryPair[0]}
                    index={1}
                    layoutVariant="wide"
                  />
                </div>
              )}
              {secondaryPair[1] && (
                <div className="lg:col-span-5">
                  <ProjectCard
                    project={secondaryPair[1]}
                    index={2}
                    layoutVariant="standard"
                  />
                </div>
              )}
            </div>
          )}

          {/* Row 3: Clean 3-Column Bento Gallery */}
          {compactRow.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {compactRow.map((project, idx) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={idx + 3}
                  layoutVariant="compact"
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Project;
