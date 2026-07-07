import { Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "../ui/SocialIcons";
import { navLinks, personal } from "../../data/portfolio";

export default function Footer() {
  const year = new Date().getFullYear();

  const handleNav = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="border-t border-slate-200 bg-slate-100 py-10 dark:border-white/10 dark:bg-[#0B1120] sm:py-14">
      <div className="section-container">
        <div className="grid gap-8 text-center sm:gap-10 md:grid-cols-3 md:text-left">
          <div>
            <p className="font-display text-lg font-bold sm:text-xl">
              <span className="gradient-text">{personal.name}</span>
            </p>
            <p className="mt-2 text-sm text-slate-600 dark:text-[#94A3B8]">Software Testing Professional · Manual  & Automation Testing</p>
            <a
              href={`mailto:${personal.email}`}
              className="mt-3 inline-block break-all text-sm text-slate-600 transition-colors hover:text-violet-600 dark:text-[#94A3B8] dark:hover:text-[#C4B5FD] sm:break-normal"
            >
              {personal.email}
            </a>
          </div>

          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-900 dark:text-[#F8FAFC] sm:mb-4">
              Quick Links
            </p>
            <ul className="grid grid-cols-2 gap-2 sm:gap-x-4 md:grid-cols-2">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => handleNav(link.id)}
                    className="text-sm text-slate-600 transition-colors hover:text-violet-600 dark:text-[#94A3B8] dark:hover:text-[#C4B5FD]"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:text-left">
            <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-900 dark:text-[#F8FAFC] sm:mb-4">
              Connect
            </p>
            <div className="flex items-center justify-center gap-3 md:justify-start">
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-slate-200 bg-white p-3 text-slate-600 transition-all hover:border-violet-300 hover:text-violet-600 dark:border-white/10 dark:bg-white/5 dark:text-[#94A3B8] dark:hover:border-[#8B5CF6]/40 dark:hover:text-[#C4B5FD]"
                aria-label="GitHub"
              >
                <GitHubIcon className="h-5 w-5" />
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-slate-200 bg-white p-3 text-slate-600 transition-all hover:border-violet-300 hover:text-violet-600 dark:border-white/10 dark:bg-white/5 dark:text-[#94A3B8] dark:hover:border-[#8B5CF6]/40 dark:hover:text-[#C4B5FD]"
                aria-label="LinkedIn"
              >
                <LinkedInIcon className="h-5 w-5" />
              </a>
              <a
                href={`mailto:${personal.email}`}
                className="rounded-xl border border-slate-200 bg-white p-3 text-slate-600 transition-all hover:border-violet-300 hover:text-violet-600 dark:border-white/10 dark:bg-white/5 dark:text-[#94A3B8] dark:hover:border-[#8B5CF6]/40 dark:hover:text-[#C4B5FD]"
                aria-label="Email"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-6 text-center text-xs text-slate-500 dark:border-white/5 dark:text-[#64748B] sm:mt-10 sm:flex-row sm:pt-8 sm:text-sm">
          <p>© {year} {personal.name}. All rights reserved.</p>
          <p>Built with React, Tailwind CSS & Framer Motion</p>
        </div>
      </div>
    </footer>
  );
}
