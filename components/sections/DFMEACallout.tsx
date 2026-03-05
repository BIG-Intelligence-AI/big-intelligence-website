"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Button from "@/components/ui/Button";

export default function DFMEACallout() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 lg:py-32">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="relative border border-accent-teal/30 rounded-lg bg-bg-secondary p-8 md:p-12 lg:p-16 overflow-hidden"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Teal glow accent */}
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent-teal to-transparent" />

          {/* Label */}
          <motion.p
            className="font-mono text-sm text-accent-teal tracking-wide"
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            IMMEDIATE VALUE &middot; NO FULL DEPLOYMENT REQUIRED
          </motion.p>

          {/* Headline */}
          <motion.h2
            className="font-display text-4xl sm:text-5xl tracking-display text-text-primary mt-4"
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            START WITH DFMEA.
            <br />
            <span className="text-accent-teal">EXPERIENCE NEXUS TODAY.</span>
          </motion.h2>

          {/* Body */}
          <motion.div
            className="mt-6 max-w-2xl space-y-4 text-text-secondary leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <p>
              The Nexus DFMEA Agent is available as a standalone module —
              delivering ISO 26262-compliant failure mode analysis in hours.
            </p>
            <p>
              Our agents generate 90% of the DFMEA. The engineer provides
              the certification of intent. We&apos;re not replacing the engineer —
              we&apos;re making them 10x more effective.
            </p>
            <p>
              OEMs and Tier 1 suppliers can experience Nexus output quality
              today, independent of full platform adoption.
            </p>
          </motion.div>

          {/* CTA */}
          <motion.div
            className="mt-8"
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Button variant="primary" href="#contact">
              Request a DFMEA Pilot →
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
