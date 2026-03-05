"use client";

import { motion, type Variants } from "framer-motion";
import Button from "@/components/ui/Button";
import StatCard from "@/components/ui/StatCard";

const stats = [
  { value: "2", label: "Agents Demo-Ready" },
  { value: "30+", label: "Yrs OEM Experience" },
  { value: "10", label: "Patents" },
  { value: "13", label: "Agents Architected" },
];

function VModelSVG() {
  const lineVariants: Variants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: (i: number) => ({
      pathLength: 1,
      opacity: 1,
      transition: {
        pathLength: { delay: 0.5 + i * 0.3, duration: 0.8, ease: "easeInOut" as const },
        opacity: { delay: 0.5 + i * 0.3, duration: 0.2 },
      },
    }),
  };

  const labelVariants: Variants = {
    hidden: { opacity: 0 },
    visible: (i: number) => ({
      opacity: 1,
      transition: { delay: 0.8 + i * 0.3, duration: 0.4 },
    }),
  };

  const labels = [
    { text: "Concept", x: 40, y: 38 },
    { text: "Requirements", x: 75, y: 88 },
    { text: "Architecture", x: 110, y: 138 },
    { text: "Design", x: 145, y: 188 },
    { text: "Validation", x: 260, y: 188 },
    { text: "Integration", x: 295, y: 138 },
    { text: "Verification", x: 330, y: 88 },
    { text: "Production", x: 365, y: 38 },
  ];

  return (
    <motion.svg
      viewBox="0 0 440 240"
      className="w-full max-w-lg"
      initial="hidden"
      animate="visible"
    >
      {/* Left side of V (teal, animated) */}
      <motion.line
        x1="80" y1="30" x2="120" y2="80"
        stroke="#00C2A8" strokeWidth="2" fill="none"
        variants={lineVariants} custom={0}
      />
      <motion.line
        x1="120" y1="80" x2="160" y2="130"
        stroke="#00C2A8" strokeWidth="2" fill="none"
        variants={lineVariants} custom={1}
      />
      <motion.line
        x1="160" y1="130" x2="200" y2="180"
        stroke="#00C2A8" strokeWidth="2" fill="none"
        variants={lineVariants} custom={2}
      />
      {/* Bottom of V */}
      <motion.line
        x1="200" y1="180" x2="240" y2="180"
        stroke="#00C2A8" strokeWidth="2" fill="none"
        variants={lineVariants} custom={3}
      />
      {/* Right side of V (dim, animated) */}
      <motion.line
        x1="240" y1="180" x2="280" y2="130"
        stroke="#1C2A3A" strokeWidth="2" fill="none"
        variants={lineVariants} custom={4}
      />
      <motion.line
        x1="280" y1="130" x2="320" y2="80"
        stroke="#1C2A3A" strokeWidth="2" fill="none"
        variants={lineVariants} custom={5}
      />
      <motion.line
        x1="320" y1="80" x2="360" y2="30"
        stroke="#1C2A3A" strokeWidth="2" fill="none"
        variants={lineVariants} custom={6}
      />

      {/* Horizontal connection lines (dashed) */}
      <motion.line
        x1="80" y1="30" x2="360" y2="30"
        stroke="#1C2A3A" strokeWidth="1" strokeDasharray="4 4"
        variants={lineVariants} custom={5}
      />
      <motion.line
        x1="120" y1="80" x2="320" y2="80"
        stroke="#1C2A3A" strokeWidth="1" strokeDasharray="4 4"
        variants={lineVariants} custom={5.5}
      />
      <motion.line
        x1="160" y1="130" x2="280" y2="130"
        stroke="#1C2A3A" strokeWidth="1" strokeDasharray="4 4"
        variants={lineVariants} custom={6}
      />

      {/* Node dots */}
      {[
        { cx: 80, cy: 30 }, { cx: 120, cy: 80 }, { cx: 160, cy: 130 }, { cx: 200, cy: 180 },
        { cx: 240, cy: 180 }, { cx: 280, cy: 130 }, { cx: 320, cy: 80 }, { cx: 360, cy: 30 },
      ].map((dot, i) => (
        <motion.circle
          key={i}
          cx={dot.cx} cy={dot.cy} r="4"
          fill={i < 4 ? "#00C2A8" : "#1C2A3A"}
          stroke={i < 4 ? "#00C2A8" : "#1C2A3A"}
          strokeWidth="1"
          variants={labelVariants} custom={i * 0.4}
        />
      ))}

      {/* Labels */}
      {labels.map((label, i) => (
        <motion.text
          key={label.text}
          x={label.x}
          y={label.y}
          className="font-mono"
          fill={i < 4 ? "#8B9AB0" : "#4A5568"}
          fontSize="9"
          textAnchor="middle"
          variants={labelVariants}
          custom={i * 0.4}
        >
          {label.text}
        </motion.text>
      ))}

      {/* "NEXUS INTERCEPTS HERE" label on left side */}
      <motion.g
        variants={labelVariants}
        custom={3}
      >
        <motion.rect
          x="8" y="95" width="45" height="16" rx="2"
          fill="rgba(0, 194, 168, 0.1)"
          stroke="#00C2A8" strokeWidth="0.5"
        />
        <motion.text
          x="30" y="106"
          fill="#00C2A8"
          fontSize="6"
          textAnchor="middle"
          fontWeight="500"
        >
          NEXUS
        </motion.text>
      </motion.g>
    </motion.svg>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-between pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1 flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center w-full py-12 lg:py-0 mt-8 lg:mt-12">
          {/* Left — Copy */}
          <div>
            <motion.h1
              className="font-display text-5xl sm:text-6xl lg:text-7xl tracking-display leading-none text-text-primary"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              THE AI ENGINEERING
            </motion.h1>
            <motion.h1
              className="font-display text-5xl sm:text-6xl lg:text-7xl tracking-display leading-none text-text-primary"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
            >
              INTELLIGENCE LAYER
            </motion.h1>
            <motion.h1
              className="font-display text-5xl sm:text-6xl lg:text-7xl tracking-display leading-none text-accent-teal"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
            >
              FOR AUTOMOTIVE.
            </motion.h1>

            <motion.p
              className="mt-6 text-lg text-text-secondary max-w-xl leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
            >
              Most automotive warranty liability originates from feature design gaps
              that existed before a single line of code was written. Nexus intercepts
              those gaps at the source — before they ship in millions of vehicles.
            </motion.p>

            <motion.div
              className="mt-8 flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.4 }}
            >
              <Button variant="primary" href="#nexus">
                Explore Nexus →
              </Button>
              <Button variant="secondary" href="#contact">
                Request a Demo
              </Button>
            </motion.div>
          </div>

          {/* Right — V-Model SVG */}
          <motion.div
            className="hidden lg:flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <VModelSVG />
          </motion.div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="w-full border-t border-b border-border bg-bg-secondary/50 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0 md:divide-x md:divide-border">
            {stats.map((stat) => (
              <StatCard key={stat.label} value={stat.value} label={stat.label} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
