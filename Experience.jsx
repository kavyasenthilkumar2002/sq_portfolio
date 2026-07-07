import { motion } from "framer-motion";
import { Briefcase, Building2, Calendar, GraduationCap, Sparkles } from "lucide-react";
import { experience } from "../../data/portfolio";

const themes = [
  {
    Icon: Briefcase,
    badge: "bg-[#8B5CF6]/15 text-[#C4B5FD] border-[#8B5CF6]/25",
    card: "border-[#8B5CF6]/20 shadow-[0_0_40px_rgba(139,92,246,0.08)]",
    node: "bg-gradient-to-br from-[#8B5CF6] to-[#A855F7] shadow-[0_0_24px_rgba(139,92,246,0.45)]",
    label: "text-[#A855F7]",
    bullet: "bg-[#A855F7]",
    tag: "border-[#8B5CF6]/20 bg-[#8B5CF6]/10 text-[#C4B5FD]",
    iconColor: "text-[#A855F7]",
    dots: "from-[#8B5CF6]/20",
  },
  {
    Icon: GraduationCap,
    badge: "bg-cyan-500/15 text-cyan-300 border-cyan-500/25",
    card: "border-cyan-500/20 shadow-[0_0_40px_rgba(34,211,238,0.08)]",
    node: "bg-gradient-to-br from-cyan-500 to-teal-500 shadow-[0_0_24px_rgba(34,211,238,0.45)]",
    label: "text-cyan-400",
    bullet: "bg-cyan-400",
    tag: "border-cyan-500/20 bg-cyan-500/10 text-cyan-300",
    iconColor: "text-cyan-400",
    dots: "from-cyan-500/20",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section-alt section-pad">
      <div className="section-container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10 px-1 text-center sm:mb-12 md:mb-16"
        >
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-violet-600 dark:border-[#8B5CF6]/30 dark:bg-[#8B5CF6]/10 dark:text-[#C4B5FD] sm:mb-4 sm:px-4 sm:py-1.5 sm:text-xs">
            <Sparkles className="h-3.5 w-3.5 text-[#A855F7]" />
            Experience
          </span>
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl md:text-4xl lg:text-5xl">
            Professional{" "}
            <span className="bg-gradient-to-r from-[#8B5CF6] via-[#A855F7] to-cyan-400 bg-clip-text text-transparent">
              Journey
            </span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-slate-600 dark:text-[#94A3B8] sm:mt-4 sm:text-base">
            Hands-on QA experience across manual testing, automation, and software quality assurance.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative mx-auto max-w-3xl">
          <div className="exp-timeline-line absolute bottom-6 left-5 top-6 w-px sm:bottom-8 sm:left-6 sm:top-8 md:left-8" />

          <div className="space-y-8 sm:space-y-10">
            {experience.map((item, index) => {
              const theme = themes[index % themes.length];
              const NodeIcon = theme.Icon;

              return (
                <motion.div
                  key={item.company}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, delay: index * 0.12 }}
                  className="relative flex min-w-0 gap-4 sm:gap-6 md:gap-10"
                >
                  {/* Timeline node */}
                  <div className="relative z-10 shrink-0 pt-4 sm:pt-6">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-full sm:h-12 sm:w-12 md:h-14 md:w-14 ${theme.node}`}
                    >
                      <NodeIcon className="h-4 w-4 text-white sm:h-5 sm:w-5 md:h-6 md:w-6" strokeWidth={1.75} />
                    </div>
                  </div>

                  {/* Card */}
                  <div
                    className={`exp-card relative min-w-0 flex-1 overflow-hidden rounded-2xl border bg-white/90 p-4 sm:p-6 md:p-7 dark:bg-[#0F172A]/80 ${theme.card}`}
                  >
                    <div
                      className={`exp-card-dots pointer-events-none absolute -right-4 -top-4 h-28 w-28 rounded-full bg-gradient-to-bl ${theme.dots} to-transparent opacity-60`}
                      aria-hidden="true"
                    />

                    <span
                      className={`inline-block rounded-full border px-3 py-0.5 text-[10px] font-bold uppercase tracking-widest ${theme.badge}`}
                    >
                      {item.timelineRole}
                    </span>

                    <h3 className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-white sm:text-xl md:text-2xl">
                      {item.role}
                    </h3>

                    <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-600 dark:text-[#94A3B8]">
                      <span className="flex items-center gap-1.5">
                        <Building2 className={`h-4 w-4 ${theme.iconColor}`} />
                        {item.company}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Calendar className={`h-4 w-4 ${theme.iconColor}`} />
                        {item.duration}
                      </span>
                    </div>

                    <div className="my-5 h-px bg-slate-200 dark:bg-white/10" />

                    <p className={`text-[10px] font-bold uppercase tracking-widest ${theme.label}`}>
                      Key Responsibilities
                    </p>

                    <ul className="mt-3 space-y-2.5">
                      {item.responsibilities.map((r) => (
                        <li key={r} className="flex items-start gap-3 text-sm leading-relaxed text-slate-600 dark:text-[#94A3B8]">
                          <span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${theme.bullet}`} />
                          {r}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {item.technologies.map((tag) => (
                        <span
                          key={tag}
                          className={`rounded-md border px-2.5 py-1 text-xs font-medium ${theme.tag}`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
