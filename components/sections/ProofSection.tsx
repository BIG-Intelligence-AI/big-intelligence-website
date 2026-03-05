"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import ProofCard from "@/components/ui/ProofCard";

const proofCards = [
  {
    title: "USPTO #63/973,930",
    description:
      'Provisional patent filed February 2026 — "Universal Provisioning System and Method for Vehicle-to-Garage Door Opener Authentication and Control"',
  },
  {
    title: "MVP: Production-Ready",
    description:
      "Android v1.0.0 \u00B7 AWS IoT Core deployed \u00B7 Firmware v6.0.0 \u00B7 Real-time Socket.IO",
  },
  {
    title: "The Methodology Works",
    description:
      "We ran our own SDV feature through the Nexus workflow first. The result was a production-ready feature and patent-pending IP.",
  },
];

export default function ProofSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 lg:py-32 bg-bg-secondary/30">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="max-w-3xl"
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-4xl sm:text-5xl tracking-display text-text-primary">
            PROOF OF PROCESS
          </h2>
          <h3 className="font-display text-2xl sm:text-3xl tracking-display text-accent-teal mt-2">
            WE USED NEXUS TO BUILD OUR OWN IP.
          </h3>
        </motion.div>

        <motion.div
          className="max-w-3xl mt-6"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <p className="text-text-secondary leading-relaxed">
            Before we asked OEMs to trust Nexus with their programs, we ran
            a real vehicle feature through the complete workflow ourselves.
            The result: Universal Garage Protocol — a cellular relay architecture
            that replaces HomeLink entirely. 99%+ uptime. 60-second QR setup.
            $15 BOM vs. $40–100 incumbent. Patent filed February 2026.
          </p>
          <p className="text-text-secondary leading-relaxed mt-4">
            This is what Nexus produces. Not documentation for its own sake —
            but engineering artifacts defensible enough to protect as IP.
          </p>
        </motion.div>

        {/* Proof Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4">
          {proofCards.map((card, i) => (
            <ProofCard
              key={card.title}
              title={card.title}
              description={card.description}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
