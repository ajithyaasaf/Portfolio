import { RiReactjsLine, RiTailwindCssLine } from "react-icons/ri";
import {
  SiMongodb,
  SiTypescript,
  SiFirebase,
  SiNextdotjs,
  SiPostgresql,
  SiPrisma,
  SiRedis,
  SiDocker,
  SiPython,
} from "react-icons/si";
import { FaNodeJs } from "react-icons/fa";
import { TbBrandReactNative } from "react-icons/tb";
import { DiNodejsSmall } from "react-icons/di";
import { motion } from "framer-motion";

const iconVarients = (duration) => ({
  initial: { y: -10 },
  animate: {
    y: [10, -10],
    transition: {
      duration: duration,
      ease: "linear",
      repeat: Infinity,
      repeatType: "reverse",
    },
  },
});

const techs = [
  { icon: <RiReactjsLine className="text-7xl text-[#61DAFB]" />, label: "React.js", duration: 2.5 },
  { icon: <SiNextdotjs className="text-7xl text-white" />, label: "Next.js", duration: 3 },
  { icon: <SiTypescript className="text-7xl text-[#3178C6]" />, label: "TypeScript", duration: 3.5 },
  { icon: <FaNodeJs className="text-7xl text-[#6CC24A]" />, label: "Node.js", duration: 4 },
  { icon: <DiNodejsSmall className="text-7xl text-[#8CC84B]" />, label: "Express.js", duration: 4.5 },
  { icon: <SiPostgresql className="text-7xl text-[#4169E1]" />, label: "PostgreSQL", duration: 5 },
  { icon: <SiPrisma className="text-7xl text-white" />, label: "Prisma", duration: 5.5 },
  { icon: <SiRedis className="text-7xl text-[#DC382D]" />, label: "Redis", duration: 6 },
  { icon: <SiFirebase className="text-7xl text-[#FFCA28]" />, label: "Firebase", duration: 6.5 },
  { icon: <SiMongodb className="text-7xl text-[#47A248]" />, label: "MongoDB", duration: 7 },
  { icon: <TbBrandReactNative className="text-7xl text-[#61DAFB]" />, label: "React Native", duration: 3.2 },
  { icon: <RiTailwindCssLine className="text-7xl text-[#38BDF8]" />, label: "Tailwind CSS", duration: 4.2 },
  { icon: <SiDocker className="text-7xl text-[#2496ED]" />, label: "Docker", duration: 5.2 },
  { icon: <SiPython className="text-7xl text-[#3776AB]" />, label: "Python", duration: 6.2 },
];

const Technologies = () => {
  return (
    <div className="border-b border-line pb-24" id="skills">
      <motion.h1
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.5 }}
        className="my-20 text-center text-4xl font-semibold tracking-tight text-ink"
      >
        Tech <span className="text-ink-subtle">Stack</span>
      </motion.h1>
      <div className="flex flex-wrap items-center justify-center gap-6">
        {techs.map((tech, index) => (
          <motion.div
            key={index}
            variants={iconVarients(tech.duration)}
            initial="initial"
            animate="animate"
            className="group rounded-2xl border border-line bg-surface p-5 text-center transition-colors hover:border-line-strong hover:bg-surface-hover"
          >
            {tech.icon}
            <p className="mt-3 text-sm font-medium text-ink-muted group-hover:text-ink transition-colors">{tech.label}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Technologies;
