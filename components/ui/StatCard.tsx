"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

interface StatCardProps {
  value: string;
  label: string;
}

function parseNumericValue(value: string): { prefix: string; number: number; suffix: string } | null {
  const match = value.match(/^([^\d]*)(\d+)(.*)$/);
  if (!match) return null;
  return {
    prefix: match[1],
    number: parseInt(match[2], 10),
    suffix: match[3],
  };
}

export default function StatCard({ value, label }: StatCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [displayValue, setDisplayValue] = useState(value);
  useEffect(() => {
    if (!isInView) return;

    const parsed = parseNumericValue(value);
    if (!parsed) return;

    const duration = 1500;
    const startTime = Date.now();
    const target = parsed.number;

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);
      setDisplayValue(`${parsed.prefix}${current}${parsed.suffix}`);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isInView, value]);

  return (
    <motion.div
      ref={ref}
      className="flex flex-col items-center text-center px-4"
      initial={{ opacity: 0, y: 10 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5 }}
    >
      <span className="font-mono text-2xl md:text-3xl text-accent-teal font-medium">
        {displayValue}
      </span>
      <span className="font-mono text-xs md:text-sm text-text-dim mt-1 uppercase tracking-wide">
        {label}
      </span>
    </motion.div>
  );
}
