"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface TeamCardProps {
  name: string;
  title: string;
  location: string;
  initials: string;
  credentials: string[];
  index?: number;
}

export default function TeamCard({
  name,
  title,
  location,
  initials,
  credentials,
  index = 0,
}: TeamCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      className="bg-bg-secondary border border-border rounded-lg overflow-hidden"
      initial={{ opacity: 0, scale: 0.97 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.5, delay: index * 0.15 }}
    >
      {/* Teal top border accent */}
      <div className="h-1 bg-accent-teal" />

      <div className="p-6 md:p-8">
        {/* Initials avatar */}
        <div className="w-16 h-16 rounded bg-bg-surface border border-border flex items-center justify-center mb-5">
          <span className="font-display text-2xl tracking-display text-accent-teal">
            {initials}
          </span>
        </div>

        {/* Name and title */}
        <h3 className="font-display text-2xl tracking-display text-text-primary">
          {name}
        </h3>
        <p className="font-mono text-sm text-accent-teal mt-1">{title}</p>
        <p className="font-mono text-xs text-text-dim mt-1">{location}</p>

        {/* Credentials */}
        <ul className="mt-5 space-y-2.5">
          {credentials.map((credential, i) => (
            <li
              key={i}
              className="font-body text-sm text-text-secondary leading-relaxed flex items-start gap-2"
            >
              <span className="text-accent-teal mt-1.5 flex-shrink-0 w-1 h-1 rounded-full bg-accent-teal" />
              <span>{credential}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}
