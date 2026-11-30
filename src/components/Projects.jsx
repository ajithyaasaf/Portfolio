import { PROJECTS } from "../constants";
import { motion } from "framer-motion";
import { FiExternalLink, FiGithub, FiLayers } from "react-icons/fi";

const Projects = () => {
  return (
    <div className="border-b border-line pb-16" id="projects">
      <motion.h1
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.5 }}
        className="my-20 text-center text-4xl font-semibold tracking-tight text-ink"
      >
        Featured <span className="text-ink-subtle">Projects</span>
      </motion.h1>

      <div className="max-w-5xl mx-auto space-y-10">
        {PROJECTS.map((project, index) => (
          <motion.div
            key={index}
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="group flex flex-col lg:flex-row gap-6 rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-line-strong"
          >
            {/* Project image */}
            <div className="w-full lg:w-48 flex-shrink-0">
              {project.image ? (
                project.projectlink ? (
                  <a href={project.projectlink} target="_blank" rel="noopener noreferrer">
                    <img
                      src={project.image}
                      alt={`${project.title} screenshot`}
                      className="w-full h-36 lg:h-32 rounded-xl border border-line object-cover transition-transform group-hover:scale-[1.02]"
                    />
                  </a>
                ) : (
                  <img
                    src={project.image}
                    alt={`${project.title} screenshot`}
                    className="w-full h-36 lg:h-32 rounded-xl border border-line object-cover"
                  />
                )
              ) : (
                <div className="flex h-36 lg:h-32 w-full flex-col items-center justify-center gap-2 rounded-xl border border-line bg-surface-subtle text-ink-muted">
                  <FiLayers className="text-2xl text-accent" />
                  <span className="text-[11px] font-medium tracking-wide uppercase text-ink-subtle">
                    Full Stack System
                  </span>
                </div>
              )}
            </div>

            {/* Project info */}
            <div className="flex flex-1 flex-col justify-between">
              <div>
                {/* Title + badge */}
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <h3 className="text-lg font-bold text-ink">{project.title}</h3>
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${project.badge === "Client Project"
                      ? "bg-accent-soft text-accent border border-accent/25"
                      : "bg-surface-subtle text-ink-muted border border-line"
                    }`}>
                    {project.badge}
                  </span>
                </div>

                <p className="text-sm leading-relaxed text-ink-muted mb-4">{project.description}</p>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="rounded-full bg-surface-subtle px-3 py-1 text-xs text-ink-muted border border-line"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action links */}
              <div className="mt-4 flex gap-4">
                {project.projectlink && (
                  <a
                    href={project.projectlink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-hover transition-colors"
                  >
                    <FiExternalLink className="text-base" />
                    Live Demo
                  </a>
                )}
                {project.githublink && (
                  <a
                    href={project.githublink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-sm font-medium text-ink-muted hover:text-ink transition-colors"
                  >
                    <FiGithub className="text-base" />
                    Source Code
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
