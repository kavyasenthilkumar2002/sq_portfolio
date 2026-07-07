export default function SubtleGradientBg() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="absolute -left-32 top-0 h-[500px] w-[500px] rounded-full bg-violet-200/40 blur-[120px] dark:bg-[#8B5CF6]/10" />
      <div className="absolute -right-32 top-1/3 h-[400px] w-[400px] rounded-full bg-purple-200/30 blur-[100px] dark:bg-[#A855F7]/8" />
      <div className="absolute bottom-0 left-1/2 h-[350px] w-[600px] -translate-x-1/2 rounded-full bg-indigo-100/50 blur-[100px] dark:bg-indigo-600/5" />
    </div>
  );
}
