import { ExternalLink } from "lucide-react";
import { GitHubIcon } from "../ui/SocialIcons";
import SectionHeading from "../ui/SectionHeading";
import Button from "../ui/Button";
import GlassCard from "../ui/GlassCard";
import { projects } from "../../data/portfolio";

export default function Projects() {
  return (
    <section id="projects" className="section-pad">
      <div className="section-container">
        <SectionHeading
          label="Projects"
          title="Testing Projects"
          subtitle="Real-world QA projects demonstrating manual testing, automation, and cross-browser validation."
        />

        <div className="grid gap-4 sm:gap-6 md:grid-cols-2">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <GlassCard key={project.title} delay={index * 0.06} className="group flex flex-col overflow-hidden !p-0">
                <div
                  className={`relative flex h-40 items-center justify-center bg-gradient-to-br ${project.imageGradient}`}
                >
                  <div className="absolute inset-0 bg-[#0F172A]/30" />
                  <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10 backdrop-blur-sm">
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <span className="absolute right-3 top-3 rounded-full border border-white/20 bg-black/30 px-3 py-1 text-[10px] font-medium text-white backdrop-blur-sm">
                    {project.testingType}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-lg font-bold text-slate-900 transition-colors group-hover:text-violet-600 dark:text-[#F8FAFC] dark:group-hover:text-[#C4B5FD]">
                    {project.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-[#94A3B8]">{project.description}</p>

                  <div className="mt-4">
                    <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-500 dark:text-[#64748B]">
                      Technologies
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {project.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-[#CBD5E1]"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 flex flex-col gap-2 border-t border-slate-200 pt-4 dark:border-white/10 sm:flex-row sm:flex-wrap">
                    <Button
                      href={project.github}
                      external
                      variant="secondary"
                      icon={GitHubIcon}
                      className="w-full !px-4 !py-2 text-xs sm:w-auto"
                    >
                      GitHub
                    </Button>
                    {project.demo && (
                      <Button
                        href={project.demo}
                        external
                        variant="outline"
                        icon={ExternalLink}
                        className="w-full !px-4 !py-2 text-xs sm:w-auto"
                      >
                        Live Demo
                      </Button>
                    )}
                  </div>
                </div>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
