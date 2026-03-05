"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Check } from "lucide-react";

interface TractionCardProps {
  title: string;
  description: string;
  index?: number;
}

export default function TractionCard({ title, description, index = 0 }: TractionCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      className="bg-bg-secondary border-l-2 border-l-accent-teal border border-border rounded p-5 flex items-start gap-4"
      initial={{ opacity: 0, scale: 0.97 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.4, delay: index * 0.08 }}
    >
      <div className="mt-0.5 flex-shrink-0">
        <Check className="w-5 h-5 text-accent-teal" />
      </div>
      <div>
        <h3 className="font-mono text-sm font-medium text-text-primary">
          {title}
        </h3>
        <p className="font-mono text-xs text-text-secondary mt-1">
          {description}
        </p>
      </div>
    </motion.div>
  );
}
