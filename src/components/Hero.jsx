import { HERO_CONTENT } from "../constants";
import { motion } from "framer-motion";
import profileImg from "../assets/Profile.jpg";
import { FaGithub, FaLinkedin, FaDownload, FaArrowRight } from "react-icons/fa";

const container = (delay) => ({
  hidden: { x: -100, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.5, delay: delay },
  },
});

const imgVariant = {
  hidden: { x: 100, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.6, delay: 0.3 },
  },
};

const Hero = () => {
  return (
    <div className="border-b border-line pb-12 lg:mb-8">
      <div className="flex flex-wrap items-center">
        {/* Left — Text Content */}
        <div className="w-full lg:w-3/5">
          <div className="flex flex-col items-center lg:items-start">
            {/* Available badge */}
            <motion.div
              variants={container(0)}
              initial="hidden"
              animate="visible"
              className="mb-5 flex items-center gap-2.5 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-medium text-ink-muted"
            >
              <span className="h-2 w-2 rounded-full bg-status" />
              Open to new opportunities
            </motion.div>

            <motion.h1
              variants={container(0.1)}
              initial="hidden"
              animate="visible"
              className="pb-3 text-5xl font-bold tracking-tight text-ink lg:mt-2 lg:text-7xl"
            >
              Ajith Kannan
            </motion.h1>

            <motion.span
              variants={container(0.4)}
              initial="hidden"
              animate="visible"
              className="text-xl sm:text-2xl font-medium tracking-tight text-ink-muted"
            >
              Full Stack Developer · React · Next.js · Node.js
            </motion.span>

            <motion.p
              variants={container(0.7)}
              initial="hidden"
              animate="visible"
              className="my-6 max-w-xl py-2 font-normal leading-relaxed text-ink-muted"
            >
              {HERO_CONTENT}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={container(1)}
              initial="hidden"
              animate="visible"
              className="flex flex-wrap gap-4"
            >
              <a
                href="https://drive.google.com/file/d/19yBbeOdj0x2NMz51ym_zQ35x84Zc9m3z/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-lg bg-[#F4F4F5] px-6 py-3 text-sm font-semibold text-[#09090B] transition-colors hover:bg-zinc-200"
              >
                <FaDownload className="text-xs" />
                Download Resume
              </a>
              <a
                href="#projects"
                className="flex items-center gap-2 rounded-lg border border-line-strong bg-surface px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-ink-subtle hover:bg-surface-hover"
              >
                View Projects
                <FaArrowRight className="text-xs" />
              </a>
            </motion.div>

            {/* Social links */}
            <motion.div
              variants={container(1.2)}
              initial="hidden"
              animate="visible"
              className="mt-6 flex gap-5"
            >
              <a
                href="https://www.linkedin.com/in/ajith-kannan-ab4175213/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-ink-muted transition-colors hover:text-ink"
              >
                <FaLinkedin className="text-lg" /> LinkedIn
              </a>
              <a
                href="https://github.com/ajithyaasaf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-ink-muted transition-colors hover:text-ink"
              >
                <FaGithub className="text-lg" /> GitHub
              </a>
            </motion.div>
          </div>
        </div>

        {/* Right — Profile Photo */}
        <motion.div
          variants={imgVariant}
          initial="hidden"
          animate="visible"
          className="w-full lg:w-2/5 flex justify-center mt-12 lg:mt-0"
        >
          <div className="relative">
            <img
              src={profileImg}
              alt="Ajith Kannan — Full Stack Developer"
              className="relative z-10 w-56 h-56 lg:w-72 lg:h-72 rounded-full object-cover border border-line-strong ring-1 ring-white/10 ring-offset-4 ring-offset-canvas shadow-2xl"
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;
