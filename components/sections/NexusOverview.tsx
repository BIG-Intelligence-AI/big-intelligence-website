"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import SquadDiagram from "@/components/ui/SquadDiagram";
import Button from "@/components/ui/Button";

const valueProps = [
  { value: "Hours", label: "Full engineering package, not weeks" },
  { value: "10–20×", label: "ROI vs. manual documentation cost" },
  { value: "$5M–$20M", label: "Saved per vehicle program" },
  { value: "90%", label: "Of engineering documentation generated automatically" },
];

export default function NexusOverview() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="nexus" className="py-24 lg:py-32">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="max-w-3xl"
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-5xl sm:text-6xl tracking-display text-text-primary">
            NEXUS
          </h2>
          <h3 className="font-display text-3xl sm:text-4xl tracking-display text-accent-teal mt-2">
            INTERCEPT THE RISK BEFORE IT SHIPS.
          </h3>
        </motion.div>

        <motion.div
          className="max-w-3xl mt-6"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <p className="text-text-secondary leading-relaxed">
            The automotive industry spends $50B+ annually on warranty claims.
            The majority traces back to feature design gaps that were present
            at concept stage — and missed. Nexus is the AI engineering intelligence
            layer that catches them first.
          </p>
          <p className="text-text-secondary leading-relaxed mt-4">
            13 specialized AI agents. 5 engineering squads. One continuous system
            that automates the left side of the V-model — before a single line of code is written.
          </p>
        </motion.div>

        {/* Squad Architecture Diagram */}
        <div className="mt-16">
          <SquadDiagram />
        </div>

        {/* Value Props Grid */}
        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {valueProps.map((prop, i) => (
            <motion.div
              key={prop.label}
              className="bg-bg-secondary border border-border rounded p-6 text-center"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: 0.4 + i * 0.1 }}
            >
              <div className="font-mono text-2xl md:text-3xl text-accent-teal font-medium">
                {prop.value}
              </div>
              <div className="font-mono text-xs text-text-dim mt-2 uppercase">
                {prop.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <Button variant="primary" href="#contact">
            Request a DFMEA Pilot →
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
