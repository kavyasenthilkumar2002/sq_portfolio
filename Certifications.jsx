import { Award, ExternalLink } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import GlassCard from "../ui/GlassCard";
import { certifications } from "../../data/portfolio";

export default function Certifications() {
  return (
    <section id="certifications" className="section-alt section-pad">
      <div className="section-container">
        <SectionHeading
          label="Certifications"
          title="Credentials & Learning"
          subtitle="Continuous upskilling in software testing, programming, and database technologies."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, index) => (
            <GlassCard key={cert.title} delay={index * 0.06} className="group overflow-hidden !p-0">
              <div
                className={`relative flex h-36 flex-col items-center justify-center bg-gradient-to-br ${cert.accent} p-6`}
              >
                <div className="absolute inset-0 bg-[#0F172A]/20" />
                <div className="relative rounded-2xl border border-white/25 bg-white/10 p-4 backdrop-blur-sm">
                  <Award className="h-10 w-10 text-white" />
                </div>
                <div className="absolute bottom-3 left-0 right-0 text-center">
                  <span className="text-[10px] font-medium uppercase tracking-widest text-white/80">
                    Certificate
                  </span>
                </div>
              </div>

              <div className="p-5">
                <h3 className="font-display text-base font-bold text-slate-900 group-hover:text-violet-600 dark:text-[#F8FAFC] dark:group-hover:text-[#C4B5FD]">
                  {cert.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#A855F7]">{cert.issuer}</p>
                {cert.url && cert.url !== "#" && (
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1 text-xs text-slate-600 hover:text-violet-600 dark:text-[#94A3B8] dark:hover:text-[#C4B5FD]"
                  >
                    View Certificate <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
