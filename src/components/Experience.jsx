import { motion } from "framer-motion";
import { EXPERIENCES } from "../constants";
import { FiBriefcase } from "react-icons/fi";

const cardVariant = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const Experience = () => {
  return (
    <div className="border-b border-line pb-24" id="experience">
      <motion.h1
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.5 }}
        className="my-20 text-center text-4xl font-semibold tracking-tight text-ink"
      >
        Work <span className="text-ink-subtle">Experience</span>
      </motion.h1>

      {/* Timeline */}
      <div className="relative max-w-4xl mx-auto">
        {/* Vertical line */}
        <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-line-strong via-line to-transparent hidden lg:block" />

        <div className="space-y-10">
          {EXPERIENCES.map((experience, index) => (
            <motion.div
              key={index}
              variants={cardVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="relative flex gap-6 lg:gap-10"
            >
              {/* Timeline icon */}
              <div className="hidden lg:flex flex-col items-center flex-shrink-0">
                <div className="z-10 flex h-12 w-12 items-center justify-center rounded-full border border-line-strong bg-surface text-ink">
                  <FiBriefcase className="text-lg" />
                </div>
              </div>

              {/* Card */}
              <div className="flex-1 rounded-xl border border-line bg-surface p-6 transition-colors hover:border-line-strong">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
                  <div>
                    <h2 className="text-xl font-bold text-ink">{experience.role}</h2>
                    <h3 className="text-sm font-medium text-accent mt-0.5">{experience.company}</h3>
                  </div>
                  <span className="flex-shrink-0 rounded-full border border-line bg-surface-subtle px-3 py-1 text-xs text-ink-muted">
                    {experience.Month || experience.year}
                  </span>
                </div>

                {/* Description */}
                <ul className="mb-5 space-y-2">
                  {experience.description.split("\n").filter(l => l.trim()).map((line, i) => (
                    <li key={i} className="flex gap-2.5 text-sm text-ink-muted leading-relaxed">
                      <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-ink-subtle" />
                      {line.trim()}
                    </li>
                  ))}
                </ul>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-2">
                  {experience.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="rounded-full bg-surface-subtle px-3 py-1 text-xs text-ink-muted border border-line hover:border-line-strong hover:text-ink transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Experience;
