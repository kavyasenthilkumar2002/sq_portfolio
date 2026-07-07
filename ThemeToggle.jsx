import { Moon, Sun } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

export default function ThemeToggle({ className = "" }) {
  const { dark, toggle } = useTheme();

  return (
    <button
      type="button"
      onClick={toggle}
      className={`rounded-xl border border-slate-200 bg-white/80 p-2.5 text-slate-600 transition-all hover:border-violet-300 hover:text-violet-600 dark:border-white/10 dark:bg-white/5 dark:text-[#94A3B8] dark:hover:border-[#8B5CF6]/40 dark:hover:text-[#C4B5FD] ${className}`}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      title={dark ? "Light mode" : "Dark mode"}
    >
      {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </button>
  );
}
