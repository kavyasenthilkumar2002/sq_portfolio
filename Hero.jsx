import { motion } from "framer-motion";
import { Download, Mail } from "lucide-react";
import QACircuitIllustration from "../ui/QACircuitIllustration";
import { heroTechBadges, personal } from "../../data/portfolio";

export default function Hero() {
  return (
    <section
      id="home"
      className="hero-section relative flex min-h-[100dvh] items-center overflow-hidden pt-20 pb-12 sm:pt-24 sm:pb-16 md:pt-28"
    >
      <div className="hero-bg-orb hero-bg-orb-1" aria-hidden="true" />
      <div className="hero-bg-orb hero-bg-orb-2" aria-hidden="true" />
      <div className="hero-bg-lines" aria-hidden="true" />

      <div className="section-container relative z-10">
        <div className="grid items-center gap-10 md:gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-20">
          {/* Content */}
          <div className="order-1 flex flex-col items-center text-center lg:items-start lg:text-left">
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-[clamp(2.25rem,10vw,5.5rem)] font-extrabold leading-[1.08] tracking-tight text-slate-900 dark:text-white"
            >
              {personal.name}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-3 font-display text-xl font-semibold text-[#A855F7] sm:mt-4 sm:text-2xl md:text-3xl"
            >
              {personal.title}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-4 max-w-lg text-sm leading-relaxed text-slate-600 dark:text-[#94A3B8] sm:mt-6 sm:text-base md:text-lg"
            >
              {personal.tagline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-8 flex w-full max-w-sm flex-col gap-3 sm:mt-10 sm:max-w-none sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start"
            >
              <a
                href={personal.resumePath}
                download="Kavya_S resume.pdf"
                className="hero-btn-primary inline-flex w-full items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold text-white sm:w-auto"
              >
                <Download className="h-4 w-4 shrink-0" />
                Download Resume
              </a>
              <a
                href="#contact"
                className="hero-btn-secondary inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#8B5CF6]/30 px-6 py-3 text-sm font-semibold text-white sm:w-auto"
              >
                <Mail className="h-4 w-4 shrink-0" />
                Contact Me
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="mt-8 flex max-w-md flex-wrap justify-center gap-2 sm:mt-10 lg:max-w-none lg:justify-start"
            >
              {heroTechBadges.map((badge) => (
                <span
                  key={badge}
                  className="rounded-md border border-violet-200 px-2.5 py-1 text-[11px] font-medium text-slate-600 dark:border-[#8B5CF6]/20 dark:text-[#CBD5E1] sm:px-3 sm:py-1.5 sm:text-xs"
                >
                  {badge}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Circuit illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="order-2 flex w-full justify-center opacity-80 sm:opacity-90 lg:order-2 lg:justify-end lg:opacity-100"
          >
            <div className="w-full max-w-[280px] sm:max-w-xs md:max-w-sm lg:max-w-md xl:max-w-lg">
              <QACircuitIllustration />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
