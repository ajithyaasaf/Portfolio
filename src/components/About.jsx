import aboutImg from "../assets/hero-portrait.png";
import { ABOUT_TEXT } from "../constants";
import { motion } from "framer-motion";

const About = () => {
  return (
    <div className="border-b border-line pb-16" id="about">
      <motion.h1
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.5 }}
        className="my-20 text-center text-4xl font-semibold tracking-tight text-ink"
      >
        About <span className="text-ink-subtle">Me</span>
      </motion.h1>

      <div className="flex flex-wrap gap-10 lg:gap-0">
        {/* Photo */}
        <motion.div
          whileInView={{ opacity: 1, x: 0 }}
          initial={{ opacity: 0, x: -60 }}
          transition={{ duration: 0.7 }}
          className="w-full lg:w-2/5 flex justify-center items-start lg:p-8"
        >
          <div className="relative overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl">
            <img
              className="w-full max-w-xs object-cover pt-4"
              src={aboutImg}
              alt="Ajith Kannan"
              loading="lazy"
              decoding="async"
            />
          </div>
        </motion.div>

        {/* Text */}
        <motion.div
          whileInView={{ opacity: 1, x: 0 }}
          initial={{ opacity: 0, x: 60 }}
          transition={{ duration: 0.7 }}
          className="w-full lg:w-3/5 flex flex-col justify-center"
        >
          {/* Bio paragraphs */}
          {ABOUT_TEXT.split("\n\n").map((para, i) => (
            <p key={i} className={`leading-relaxed mb-4 ${i === 0 ? "text-lg font-normal text-ink" : "text-base text-ink-muted"}`}>
              {para}
            </p>
          ))}

          {/* Highlight chips */}
          <div className="mt-4 flex flex-wrap gap-2.5">
            {[
              "React / Next.js",
              "Node.js / Express",
              "PostgreSQL / Prisma",
              "React Native",
              "Redis / BullMQ",
              "Docker / TypeScript",
            ].map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm text-ink-muted"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
