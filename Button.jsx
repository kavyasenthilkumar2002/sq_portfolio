import { motion } from "framer-motion";

const variants = {
  primary:
    "bg-gradient-to-r from-[#8B5CF6] to-[#A855F7] text-white shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 hover:brightness-110",
  secondary:
    "border border-slate-200 bg-white text-slate-800 hover:border-violet-300 hover:bg-violet-50 dark:border-white/15 dark:bg-white/5 dark:text-[#F8FAFC] dark:hover:border-[#8B5CF6]/50 dark:hover:bg-[#8B5CF6]/10",
  accent:
    "bg-[#A855F7] text-white shadow-lg shadow-fuchsia-500/20 hover:bg-[#9333EA]",
  ghost: "text-slate-600 hover:text-slate-900 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]",
  outline:
    "border border-slate-300 text-slate-700 hover:border-[#8B5CF6] hover:text-violet-600 dark:border-white/20 dark:text-[#F8FAFC] dark:hover:text-[#C4B5FD]",
};

export default function Button({
  children,
  variant = "primary",
  href,
  onClick,
  className = "",
  icon: Icon,
  external = false,
  type = "button",
  ...props
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]/50 disabled:pointer-events-none disabled:opacity-60";

  const classes = `${base} ${variants[variant]} ${className}`;

  const content = (
    <>
      {Icon && <Icon className="h-4 w-4 shrink-0" />}
      {children}
    </>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        download={props.download}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className={classes}
        whileHover={{ scale: 1.03, y: -2 }}
        whileTap={{ scale: 0.98 }}
        {...props}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      className={classes}
      whileHover={props.disabled ? undefined : { scale: 1.03, y: -2 }}
      whileTap={props.disabled ? undefined : { scale: 0.98 }}
      {...props}
    >
      {content}
    </motion.button>
  );
}
