import { motion } from "framer-motion";

export default function SectionHeading({ label, title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="mb-10 px-1 text-center sm:mb-12 md:mb-16"
    >
      <span className="mb-3 inline-block rounded-full border border-violet-200 bg-violet-50 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-violet-600 dark:border-[#8B5CF6]/30 dark:bg-[#8B5CF6]/10 dark:text-[#C4B5FD] sm:px-4 sm:text-xs">
        {label}
      </span>
      <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-[#F8FAFC] sm:text-3xl md:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-[#94A3B8] sm:mt-4 sm:text-base">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
