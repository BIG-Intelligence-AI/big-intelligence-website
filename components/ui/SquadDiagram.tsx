"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface Squad {
  name: string;
  color: string;
  agents: string[];
}

const squads: Squad[] = [
  {
    name: "Concept Squad",
    color: "#2563EB",
    agents: ["Ideation", "Feature Description", "Use Case", "Regulatory"],
  },
  {
    name: "Engineering Squad",
    color: "#16A34A",
    agents: ["Requirements", "MBSE Design", "V&V"],
  },
  {
    name: "Assurance Squad",
    color: "#D97706",
    agents: ["HARA (ISO 26262)", "TARA (ISO 21434)"],
  },
  {
    name: "Reliability Squad",
    color: "#DC2626",
    agents: ["DFMEA", "Data Analytics"],
  },
  {
    name: "Lifecycle Squad",
    color: "#7B2FBE",
    agents: ["Service Strategy", "Manufacturing Strategy"],
  },
];

export default function SquadDiagram() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <div ref={ref} className="w-full max-w-5xl mx-auto">
      {/* Master Orchestrator */}
      <motion.div
        className="flex justify-center mb-8"
        initial={{ opacity: 0, y: -10 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
      >
        <div className="bg-bg-surface border border-accent-teal rounded px-6 py-3 text-center">
          <span className="font-mono text-sm text-accent-teal font-medium">
            Master Orchestrator
          </span>
        </div>
      </motion.div>

      {/* Connector lines */}
      <motion.div
        className="flex justify-center mb-6"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.3, delay: 0.3 }}
      >
        <div className="w-px h-6 bg-accent-teal/40" />
      </motion.div>

      {/* Horizontal connector */}
      <motion.div
        className="hidden md:block relative mb-6"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.3, delay: 0.4 }}
      >
        <div className="absolute left-[10%] right-[10%] top-0 h-px bg-accent-teal/20" />
        {/* Vertical drops */}
        <div className="flex justify-between px-[10%]">
          {squads.map((_, i) => (
            <div key={i} className="w-px h-4 bg-accent-teal/20" />
          ))}
        </div>
      </motion.div>

      {/* Squad Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {squads.map((squad, i) => (
          <motion.div
            key={squad.name}
            className="bg-bg-surface border border-border rounded overflow-hidden"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.4, delay: 0.5 + i * 0.08 }}
          >
            {/* Squad header with color bar */}
            <div
              className="px-3 py-2"
              style={{ backgroundColor: `${squad.color}20` }}
            >
              <div
                className="w-full h-0.5 rounded mb-2"
                style={{ backgroundColor: squad.color }}
              />
              <h4
                className="font-mono text-xs font-medium"
                style={{ color: squad.color }}
              >
                {squad.name}
              </h4>
            </div>

            {/* Agents */}
            <div className="p-3 space-y-1.5">
              {squad.agents.map((agent) => (
                <div
                  key={agent}
                  className="font-mono text-[11px] text-text-secondary bg-bg-primary rounded px-2 py-1.5 border border-border/50"
                >
                  {agent}
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
