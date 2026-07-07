import { motion } from "framer-motion";
import { ClipboardCheck } from "lucide-react";
import { testCaseShowcase } from "../../data/portfolio";

export default function TestCases() {
  return (
    <section id="test-cases" className="section-pad">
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
            <ClipboardCheck className="h-3.5 w-3.5 text-[#A855F7]" />
            Test Cases
          </span>
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl md:text-4xl lg:text-5xl">
            QA Documentation{" "}
            <span className="bg-gradient-to-r from-[#8B5CF6] via-[#A855F7] to-sky-400 bg-clip-text text-transparent">
              Showcase
            </span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-600 dark:text-[#94A3B8] sm:mt-4 sm:text-base">
            Structured test artifacts demonstrating professional QA documentation and defect management.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid gap-4 sm:gap-5 md:grid-cols-2">
          {testCaseShowcase.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.category}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                whileHover={{ y: -4 }}
                className="group rounded-2xl border border-slate-200 bg-white p-6 transition-colors hover:border-violet-300 hover:bg-violet-50/50 dark:border-white/10 dark:bg-[#0F172A]/60 dark:hover:border-[#8B5CF6]/25 dark:hover:bg-[#1E293B]/40"
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${item.iconBg} transition-transform group-hover:scale-105`}
                  >
                    <Icon className={`h-6 w-6 ${item.iconColor}`} strokeWidth={1.75} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <span
                      className={`text-[10px] font-bold uppercase tracking-widest ${item.categoryColor}`}
                    >
                      {item.category}
                    </span>
                    <h3 className="mt-2 font-display text-lg font-bold text-slate-900 transition-colors group-hover:text-violet-600 dark:text-[#F8FAFC] dark:group-hover:text-[#C4B5FD]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-[#94A3B8]">{item.description}</p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
