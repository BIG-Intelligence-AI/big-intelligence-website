"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface ProofCardProps {
  title: string;
  description: string;
  index?: number;
}

export default function ProofCard({ title, description, index = 0 }: ProofCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      className="bg-bg-secondary border-l-2 border-l-accent-teal border border-border rounded p-6"
      initial={{ opacity: 0, scale: 0.97 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <h3 className="font-mono text-sm font-medium text-accent-teal mb-2">
        {title}
      </h3>
      <p className="font-body text-sm text-text-secondary leading-relaxed">
        {description}
      </p>
    </motion.div>
  );
}
