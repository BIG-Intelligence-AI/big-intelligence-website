"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function ConvictionStatement() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 lg:py-32">
      <div
        ref={ref}
        className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
      >
        <motion.h2
          className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-display text-text-primary leading-tight"
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          $50 BILLION DOLLARS.
          <br />
          EVERY YEAR.
          <br />
          <span className="text-accent-teal">MOST OF IT PREVENTABLE.</span>
        </motion.h2>

        <motion.div
          className="mt-10 space-y-6 text-lg text-text-secondary leading-relaxed text-left"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <p>
            The automotive industry pays $50B+ annually in warranty claims.
            The root cause is almost never the code. It&apos;s the engineering
            decisions that happened upstream — requirements that were ambiguous,
            hazard analyses that were rushed, failure modes that weren&apos;t modeled
            until something broke in the field.
          </p>
          <p>
            By the time a warranty claim is filed, the gap that caused it was
            present at feature concept. It just went undetected through every
            gate that was supposed to catch it.
          </p>
          <p>
            Nexus moves the interception point to where the leverage actually is —
            before the V-model&apos;s right side is ever built.
          </p>
          <p>
            BIG Intelligence was founded by the engineers who sat inside those
            programs and watched it happen. We know exactly where the gaps form.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
