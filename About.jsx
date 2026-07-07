import { motion } from "framer-motion";
import { Award, Briefcase, Target } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import ProfileAvatar from "../ui/ProfileAvatar";
import { aboutContent, personal } from "../../data/portfolio";

export default function About() {
  return (
    <section id="about" className="section-alt section-pad">
      <div className="section-container">
        <SectionHeading
          label="About"
          title="About Me"
          subtitle="Lead Software Quality professional passionate about delivering reliable, high-quality software through effective manual and automation testing practices."
        />

        <div className="grid items-center gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex justify-center"
          >
            <ProfileAvatar name={personal.name} size="xl" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="glass rounded-2xl p-6 sm:p-8">
              <div className="mb-4 flex items-center gap-3">
                <div className="rounded-xl bg-[#8B5CF6]/15 p-3">
                  <Briefcase className="h-5 w-5 text-[#A855F7]" />
                </div>
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-[#F8FAFC]">Professional Summary</h3>
              </div>
              <p className="text-base leading-relaxed text-slate-600 dark:text-[#94A3B8]">{aboutContent.summary}</p>

              <div className="mt-6 flex items-start gap-3">
                <div className="rounded-xl bg-[#8B5CF6]/15 p-2.5">
                  <Target className="h-4 w-4 text-[#A855F7]" />
                </div>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-[#94A3B8]">{aboutContent.objective}</p>
              </div>

              <ul className="mt-6 space-y-2">
                {aboutContent.overview.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-slate-600 dark:text-[#94A3B8]">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A855F7]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {aboutContent.highlights.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-5 py-4 dark:border-white/10 dark:bg-[#1E293B]"
            >
              <Award className="h-5 w-5 text-[#A855F7]" />
              <div>
                <p className="font-display text-lg font-bold text-slate-900 dark:text-[#F8FAFC]">{item.value}</p>
                <p className="text-xs text-slate-600 dark:text-[#94A3B8]">{item.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
