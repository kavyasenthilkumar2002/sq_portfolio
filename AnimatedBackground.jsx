export default function AnimatedBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-white dark:bg-slate-950" />
      <div
        className="absolute inset-0 opacity-60 dark:opacity-30"
        style={{
          backgroundImage: `
            radial-gradient(circle at 15% 20%, rgba(59, 130, 246, 0.08) 0%, transparent 45%),
            radial-gradient(circle at 85% 15%, rgba(30, 58, 138, 0.06) 0%, transparent 40%),
            radial-gradient(circle at 50% 90%, rgba(59, 130, 246, 0.05) 0%, transparent 50%)
          `,
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.04] dark:opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(30,58,138,0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(30,58,138,0.3) 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
        }}
      />
    </div>
  );
}
