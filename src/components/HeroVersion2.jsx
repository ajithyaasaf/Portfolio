import { motion } from "framer-motion";
import heroPortrait from "../assets/hero-portrait.png";
import { RiReactjsLine, RiTailwindCssLine } from "react-icons/ri";
import { SiNextdotjs, SiTypescript, SiFirebase, SiMongodb } from "react-icons/si";
import { FaNodeJs } from "react-icons/fa";
import { TbBrandReactNative } from "react-icons/tb";

/**
 * Hero Version 2 — Alternate editorial layered Hero saved for future use.
 *
 * Differences vs. Hero.jsx:
 * 1. Top-locked portrait overlap (`lg:top-[clamp(3.25rem,5.4vw,4.75rem)]`) and wider
 *    role spacing (`mt-10 xl:mt-12`) so hair overlaps `AJITH KANNAN` and role flanks neck/jaw.
 * 2. Moody portrait color grading (`brightness-[0.88] contrast-[1.08] saturate-[0.94] sepia-[0.06]`)
 *    with a lower shadow gradient overlay melting the blazer into `#09090B`.
 * 3. Mid-lower-left intro/CTA placement (`lg:my-auto lg:pt-20`) and seamless bottom
 *    tech marquee strip without a top border divider.
 *
 * To activate: swap `import Hero from "./components/Hero";` in `src/App.jsx` to `./components/HeroVersion2`.
 */

const stripItems = [
  { icon: RiReactjsLine, name: "React" },
  { icon: SiNextdotjs, name: "Next.js" },
  { icon: SiTypescript, name: "TypeScript" },
  { icon: FaNodeJs, name: "Node.js" },
  { icon: SiFirebase, name: "Firebase" },
  { icon: SiMongodb, name: "MongoDB" },
  { icon: RiTailwindCssLine, name: "Tailwind CSS" },
  { icon: TbBrandReactNative, name: "React Native" },
];

const HeroVersion2 = () => {
  return (
    <section className="relative flex flex-1 flex-col justify-between overflow-hidden">
      {/* Layer 0: Subtle warm champagne curved light sweep */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_48%_at_64%_62%,rgba(202,181,132,0.14),rgba(130,115,80,0.05)_48%,transparent_74%)]" />
        <svg
          className="absolute -bottom-12 right-[-10%] h-[78%] w-[95%] opacity-35"
          viewBox="0 0 1200 700"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="heroArcV2" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#cab584" stopOpacity="0" />
              <stop offset="45%" stopColor="#cab584" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#cab584" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M 120 680 Q 620 420 1180 220"
            stroke="url(#heroArcV2)"
            strokeWidth="2"
          />
          <path
            d="M 80 700 Q 640 430 1200 240 L 1200 700 Z"
            fill="url(#heroArcV2)"
            opacity="0.18"
          />
        </svg>
      </div>

      {/* Main Stage */}
      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-6 pt-4 sm:px-10 lg:min-h-[600px] xl:min-h-[640px] lg:pt-8">
        {/* Layer 1: Oversized Background Typography */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="relative z-10 text-center select-none"
        >
          <h1 className="font-display text-[clamp(1.75rem,6.2vw,5.75rem)] font-normal uppercase leading-[0.98] tracking-[0.06em] text-ink whitespace-nowrap">
            AJITH KANNAN
          </h1>

          {/* Desktop split role — level with jawline/neck */}
          <div className="mt-10 xl:mt-12 hidden lg:flex items-center justify-between px-1">
            <span className="font-display text-[clamp(1rem,2.1vw,1.95rem)] uppercase tracking-[0.18em] text-ink/85">
              FULL STACK
            </span>
            <span className="font-display text-[clamp(1rem,2.1vw,1.95rem)] uppercase tracking-[0.18em] text-ink/85">
              DEVELOPER
            </span>
          </div>

          {/* Mobile/tablet centered role */}
          <p className="mt-2.5 font-display text-[11px] sm:text-sm uppercase tracking-[0.22em] text-ink-muted lg:hidden">
            FULL STACK DEVELOPER
          </p>
        </motion.div>

        {/* Layer 2: Foreground Transparent Portrait Cutout — locked to overlap headline */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.15, ease: "easeOut" }}
          className="pointer-events-none relative z-20 mx-auto -mt-2 w-64 sm:w-80 lg:absolute lg:left-1/2 lg:top-[clamp(3.25rem,5.4vw,4.75rem)] lg:mt-0 lg:w-auto lg:-translate-x-1/2"
        >
          <div className="relative">
            <img
              src={heroPortrait}
              alt="Ajith Kannan — Full Stack Developer"
              className="mx-auto h-auto w-full object-contain object-top brightness-[0.88] contrast-[1.08] saturate-[0.94] sepia-[0.06] lg:h-[520px] xl:h-[580px] lg:w-auto"
              style={{
                maskImage:
                  "linear-gradient(to bottom, black 54%, rgba(0,0,0,0.6) 76%, transparent 97%)",
                WebkitMaskImage:
                  "linear-gradient(to bottom, black 54%, rgba(0,0,0,0.6) 76%, transparent 97%)",
              }}
            />
            {/* Subtle dark studio shadow blend over lower blazer */}
            <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-canvas via-canvas/45 to-transparent" />
          </div>
        </motion.div>

        {/* Layer 3: Mid-Lower-Left Intro & CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.3, ease: "easeOut" }}
          className="relative z-30 -mt-8 pb-8 text-center lg:my-auto lg:max-w-[270px] xl:max-w-[300px] lg:pt-20 lg:pb-12 lg:text-left"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-[11px] font-medium text-ink-muted backdrop-blur-[2px]">
            <span className="h-1.5 w-1.5 rounded-full bg-status" />
            Open to opportunities
          </div>

          <p className="mt-3.5 text-xs sm:text-sm font-light leading-relaxed text-ink-muted">
            Full Stack Developer crafting scalable web apps, real-time CRMs, and
            modern e-commerce platforms.
          </p>

          <div className="mt-5">
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full bg-[#F4F4F5] px-6 py-2.5 text-xs sm:text-sm font-semibold text-[#09090B] transition-all hover:bg-zinc-200 active:scale-[0.98]"
            >
              Get in Touch
            </a>
          </div>
        </motion.div>
      </div>

      {/* Layer 4: Seamless Bottom Monochrome Tech Strip */}
      <div className="relative z-30 py-5">
        <div
          className="mx-auto max-w-7xl overflow-hidden px-6 sm:px-10"
          style={{
            maskImage:
              "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
          }}
        >
          <div className="flex w-max animate-marquee items-center gap-12 sm:gap-16">
            {[...stripItems, ...stripItems].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={`${item.name}-${idx}`}
                  className="flex items-center gap-2.5 text-ink-subtle transition-colors hover:text-ink"
                >
                  <Icon className="text-lg sm:text-xl" />
                  <span className="text-xs sm:text-sm font-medium tracking-wide whitespace-nowrap">
                    {item.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroVersion2;
