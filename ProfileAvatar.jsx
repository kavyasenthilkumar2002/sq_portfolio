import { motion } from "framer-motion";
import { personal } from "../../data/portfolio";

export default function ProfileAvatar({ name, image = personal.profileImage, size = "lg", className = "" }) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const sizes = {
    md: "h-28 w-28 sm:h-32 sm:w-32 text-3xl",
    lg: "h-40 w-40 sm:h-48 sm:w-48 md:h-56 md:w-56 text-4xl sm:text-5xl",
    xl: "h-44 w-44 sm:h-52 sm:w-52 md:h-60 md:w-60 lg:h-64 lg:w-64 text-5xl sm:text-6xl",
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`relative ${className}`}
    >
      <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-[#8B5CF6] via-[#A855F7] to-[#EC4899] opacity-80 blur-sm" />
      <div
        className={`relative overflow-hidden rounded-full bg-gradient-to-br from-slate-100 to-slate-200 ring-2 ring-violet-300 sm:ring-4 dark:from-[#1E293B] dark:to-[#0F172A] dark:ring-[#8B5CF6]/30 ${sizes[size]}`}
      >
        {image ? (
          <img
            src={image}
            alt={name}
            className="h-full w-full object-cover object-center"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center font-display font-bold">
            <span className="gradient-text">{initials}</span>
          </div>
        )}
      </div>
    </motion.div>
  );
}
