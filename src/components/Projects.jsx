import { useState } from "react";
import { PROJECTS } from "../constants";
import { motion } from "framer-motion";
import { FiExternalLink, FiGithub, FiLock, FiSmartphone } from "react-icons/fi";

const CATEGORIES = ["All", "Websites", "CRMs", "Mobile Apps"];

const DOMAINS = [
  "Solar Energy · Enterprise CRM",
  "Insurance · 8+ Mos Production",
  "Hospitality · Hotel CRM",
  "Retail & E-Commerce",
  "Travel & Food Ordering",
  "Healthcare & Mobile Apps",
];

const Projects = () => {
  const [activeTab, setActiveTab] = useState("All");

  const filteredProjects =
    activeTab === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeTab);

  const getCount = (cat) =>
    cat === "All"
      ? PROJECTS.length
      : PROJECTS.filter((p) => p.category === cat).length;

  return (
    <div className="border-b border-line pb-20" id="projects">
      <motion.h1
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.5 }}
        className="mt-20 mb-8 text-center text-4xl font-semibold tracking-tight text-ink"
      >
        Featured <span className="text-ink-subtle">Projects</span>
      </motion.h1>

      {/* Category Filter Tabs */}
      <div className="mb-10 flex flex-wrap items-center justify-center gap-2">
        {CATEGORIES.map((category) => {
          const isActive = activeTab === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveTab(category)}
              className={`rounded-full px-4 py-1.5 text-xs sm:text-sm font-medium transition-colors ${
                isActive
                  ? "bg-[#F4F4F5] text-[#09090B]"
                  : "border border-line bg-surface text-ink-muted hover:border-line-strong hover:text-ink"
              }`}
            >
              {category}{" "}
              <span className={isActive ? "text-[#09090B]/70" : "text-ink-subtle"}>
                ({getCount(category)})
              </span>
            </button>
          );
        })}
      </div>

      {/* 2-Column Project Grid (Mobile & Desktop) */}
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-3 md:gap-6">
        {filteredProjects.map((project, index) => (
          <motion.div
            key={project.title}
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.45, delay: (index % 2) * 0.08 }}
            viewport={{ once: true }}
            className="group flex flex-col overflow-hidden rounded-xl md:rounded-2xl border border-line bg-surface transition-colors hover:border-line-strong"
          >
            {/* Preview Media */}
            <div className="relative aspect-video w-full overflow-hidden border-b border-line bg-surface-subtle">
              {project.mobileImages ? (
                <div className="flex h-full w-full items-center justify-center gap-1 sm:gap-2 md:gap-3.5 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.05),transparent_72%)] px-2 py-2 md:px-4 md:py-3">
                  {project.mobileImages.map((screen, idx) => (
                    <img
                      key={idx}
                      src={screen}
                      alt={`${project.title} screen ${idx + 1}`}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-auto rounded md:rounded-lg border border-white/15 object-cover shadow-lg transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ))}
                </div>
              ) : project.image ? (
                project.projectlink ? (
                  <a
                    href={project.projectlink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block h-full w-full"
                  >
                    <img
                      src={project.image}
                      alt={`${project.title} preview`}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </a>
                ) : (
                  <img
                    src={project.image}
                    alt={`${project.title} preview`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                )
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 md:gap-2.5 px-2 md:px-6 text-center">
                  <div className="flex h-8 w-8 md:h-11 md:w-11 items-center justify-center rounded-lg md:rounded-xl border border-line-strong bg-surface text-accent">
                    <FiSmartphone className="text-base md:text-xl" />
                  </div>
                  <div>
                    <p className="text-[10px] md:text-xs font-medium uppercase tracking-wider text-ink-muted">
                      React Native App
                    </p>
                    <p className="hidden md:block mt-0.5 text-[11px] text-ink-subtle">
                      Mobile UI screenshots coming soon
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Card Body */}
            <div className="flex flex-1 flex-col justify-between p-3 sm:p-4 md:p-6">
              <div>
                <div className="mb-1.5 md:mb-2.5 flex flex-wrap items-center justify-between gap-1.5 md:gap-2">
                  <h3 className="text-xs sm:text-sm md:text-lg font-bold leading-snug text-ink">
                    {project.title}
                  </h3>
                  <span
                    className={`rounded-full px-2 py-0.5 md:px-2.5 text-[9px] md:text-[11px] font-medium ${
                      project.isHighlight
                        ? "border border-accent/25 bg-accent-soft text-accent"
                        : "border border-line bg-surface-subtle text-ink-muted"
                    }`}
                  >
                    {project.badge}
                  </span>
                </div>

                <p className="mb-3 md:mb-4 line-clamp-3 md:line-clamp-none text-[11px] sm:text-xs md:text-sm leading-relaxed text-ink-muted">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1 md:gap-1.5">
                  {project.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="rounded-full border border-line bg-surface-subtle px-2 py-0.5 md:px-2.5 text-[10px] md:text-xs text-ink-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Footer Links */}
              <div className="mt-3 md:mt-5 flex flex-wrap items-center gap-3 md:gap-4 border-t border-line/70 pt-2.5 md:pt-4">
                {project.projectlink && (
                  <a
                    href={project.projectlink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 md:gap-1.5 text-xs md:text-sm font-medium text-accent transition-colors hover:text-accent-hover"
                  >
                    <FiExternalLink className="text-xs md:text-base" />
                    Live Demo
                  </a>
                )}
                {project.githublink && (
                  <a
                    href={project.githublink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 md:gap-1.5 text-xs md:text-sm font-medium text-ink-muted transition-colors hover:text-ink"
                  >
                    <FiGithub className="text-xs md:text-base" />
                    Source Code
                  </a>
                )}
                {!project.projectlink && !project.githublink && (
                  <span className="flex items-center gap-1 md:gap-1.5 text-[10px] md:text-xs font-medium text-ink-subtle">
                    <FiLock className="text-[10px] md:text-xs flex-shrink-0" />
                    <span className="truncate">
                      {project.statusNote || "Private / Client System (NDA)"}
                    </span>
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Industries & Domains Delivered Strip */}
      <div className="mx-auto mt-14 max-w-5xl text-center">
        <p className="mb-4 text-xs font-medium uppercase tracking-widest text-ink-subtle">
          Domains &amp; Production Systems Delivered
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {DOMAINS.map((domain) => (
            <span
              key={domain}
              className="rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs text-ink-muted"
            >
              {domain}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;
