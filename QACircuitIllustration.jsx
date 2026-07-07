import { motion } from "framer-motion";
import { Bug } from "lucide-react";

const circuitPaths = [
  "M420 40 L320 140 L220 240 L120 340 L40 420",
  "M460 80 L360 180 L260 280 L160 380",
  "M380 20 L280 120 L180 220 L80 320 L20 400",
  "M440 120 L340 220 L240 320 L140 420",
  "M400 60 L300 160 L200 260 L100 360",
];

const branchPaths = [
  "M320 140 L380 100",
  "M220 240 L280 200",
  "M120 340 L180 300",
  "M360 180 L420 140",
  "M260 280 L320 240",
  "M160 380 L220 340",
  "M280 120 L340 80",
  "M180 220 L240 180",
];

const nodes = [
  [420, 40], [320, 140], [220, 240], [120, 340], [40, 420],
  [360, 180], [260, 280], [160, 380], [380, 100], [280, 200],
  [180, 300], [440, 120], [340, 220], [240, 320], [140, 420],
];

export default function QACircuitIllustration() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 48 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-full max-w-md lg:max-w-lg xl:max-w-xl"
      aria-hidden="true"
    >
      <div className="hero-circuit-glow absolute inset-0 rounded-full" />

      <div className="relative aspect-square w-full">
      <svg
        viewBox="0 0 480 480"
        className="absolute inset-0 h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="neonGrad" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#8B5CF6" />
            <stop offset="50%" stopColor="#A855F7" />
            <stop offset="100%" stopColor="#EC4899" />
          </linearGradient>
          <linearGradient id="neonGradSoft" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#EC4899" stopOpacity="0.05" />
          </linearGradient>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="glowStrong" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Ambient diagonal wash */}
        <path
          d="M480 0 L0 480"
          stroke="url(#neonGradSoft)"
          strokeWidth="120"
          strokeLinecap="round"
          opacity="0.4"
        />

        {/* Main circuit traces */}
        {circuitPaths.map((d, i) => (
          <path
            key={`main-${i}`}
            d={d}
            stroke="url(#neonGrad)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#glow)"
            className="hero-circuit-line"
            style={{ animationDelay: `${i * 0.4}s` }}
          />
        ))}

        {/* Branch traces */}
        {branchPaths.map((d, i) => (
          <path
            key={`branch-${i}`}
            d={d}
            stroke="url(#neonGrad)"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="0.6"
            filter="url(#glow)"
            className="hero-circuit-line"
            style={{ animationDelay: `${i * 0.25 + 0.2}s` }}
          />
        ))}

        {/* Circuit nodes */}
        {nodes.map(([cx, cy], i) => (
          <circle
            key={`node-${i}`}
            cx={cx}
            cy={cy}
            r={i % 3 === 0 ? 4 : 2.5}
            fill={i % 3 === 0 ? "#A855F7" : "#8B5CF6"}
            opacity={i % 3 === 0 ? 0.9 : 0.5}
            filter="url(#glow)"
            className="hero-circuit-node"
            style={{ animationDelay: `${i * 0.15}s` }}
          />
        ))}

        {/* Hex frame around bug */}
        <polygon
          points="240,175 275,195 275,235 240,255 205,235 205,195"
          stroke="url(#neonGrad)"
          strokeWidth="1.5"
          fill="rgba(139, 92, 246, 0.06)"
          filter="url(#glow)"
          className="hero-circuit-line"
        />

        {/* Inner ring */}
        <circle
          cx="240"
          cy="215"
          r="52"
          stroke="url(#neonGrad)"
          strokeWidth="1"
          strokeDasharray="6 8"
          opacity="0.5"
          className="hero-circuit-spin"
          style={{ transformOrigin: "240px 215px" }}
        />
      </svg>

      {/* Central bug icon */}
      <motion.div
        className="hero-bug-pulse absolute left-1/2 top-[44.8%] -translate-x-1/2 -translate-y-1/2"
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        <Bug className="h-12 w-12 text-[#EC4899]" strokeWidth={1.5} />
      </motion.div>

      {/* Floating accent dots */}
      <div className="hero-float-dot absolute right-[15%] top-[18%] h-1.5 w-1.5 rounded-full bg-[#EC4899]" />
      <div className="hero-float-dot absolute bottom-[22%] left-[12%] h-1 w-1 rounded-full bg-[#8B5CF6]" style={{ animationDelay: "1.5s" }} />
      <div className="hero-float-dot absolute right-[8%] bottom-[30%] h-1.5 w-1.5 rounded-full bg-[#A855F7]" style={{ animationDelay: "0.8s" }} />
      </div>
    </motion.div>
  );
}
