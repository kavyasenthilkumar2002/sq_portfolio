import { motion } from "framer-motion";
import SectionHeading from "../ui/SectionHeading";
import { skillCategories } from "../../data/portfolio";

export default function Skills() {
  return (
    <section id="skills" className="section-pad">
      <div className="section-container">
        <SectionHeading
          label="Skills"
          title="Technical Expertise"
          subtitle="Core competencies in manual testing, automation, API validation, and defect management."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                whileHover={{ y: -6 }}
                className="glass rounded-2xl p-6"
              >
                <div className="mb-5 flex items-center gap-3">
                  <div className="rounded-xl bg-[#8B5CF6]/15 p-3 transition-colors group-hover:bg-[#8B5CF6]/25">
                    <Icon className="h-5 w-5 text-[#A855F7]" />
                  </div>
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-[#F8FAFC]">{category.title}</h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-violet-300 hover:text-violet-700 dark:border-white/10 dark:bg-white/5 dark:text-[#CBD5E1] dark:hover:border-[#8B5CF6]/40 dark:hover:text-[#F8FAFC]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
