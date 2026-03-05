"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";

const intents = [
  {
    title: "OEM Partnership",
    description: "Nexus pilot program \u00B7 mandate your supply chain \u00B7 early access",
  },
  {
    title: "Tier 1 / Supplier Partnership",
    description: "DFMEA pilot \u00B7 no full platform adoption required",
  },
  {
    title: "General Inquiry",
    description: "Engineering, press, or BD conversations",
  },
];

export default function ContactCTA() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="py-24 lg:py-32 bg-bg-secondary/30">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h2
          className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-display text-text-primary"
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          PARTNER. INVEST. BUILD WITH US.
        </motion.h2>

        <motion.p
          className="mt-4 text-lg text-text-secondary max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          We&apos;re actively engaging OEM partners, Tier 1 suppliers, and investors.
          If you&apos;re building for the SDV era, let&apos;s talk.
        </motion.p>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
          {intents.map((intent, i) => (
            <motion.a
              key={intent.title}
              href="mailto:inquire@BigIntelligenceAI.com"
              className="bg-bg-secondary border border-border rounded-lg p-6 text-left hover:border-accent-teal/40 transition-colors duration-300 group"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
            >
              <h3 className="font-body text-base font-medium text-text-primary">
                {intent.title}
              </h3>
              <p className="font-mono text-xs text-text-secondary mt-1">
                {intent.description}
              </p>
              <div className="mt-4 flex items-center gap-2 text-accent-teal text-sm font-medium group-hover:gap-3 transition-all duration-200">
                <ArrowRight className="w-4 h-4" />
                <span>Get in Touch</span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
