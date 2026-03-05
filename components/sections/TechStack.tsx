"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Cloud,
  GitBranch,
  Wifi,
  Shield,
  FileCheck,
  Wrench,
} from "lucide-react";

const techItems = [
  {
    icon: Cloud,
    label: "AWS Bedrock",
    description: "Claude Sonnet inference \u00B7 enterprise-grade AI",
  },
  {
    icon: GitBranch,
    label: "LangGraph DAG",
    description: "Multi-agent orchestration \u00B7 configurable HITL gates",
  },
  {
    icon: Wifi,
    label: "AWS IoT Core",
    description: "Device Shadows \u00B7 MQTT \u00B7 99%+ uptime",
  },
  {
    icon: Shield,
    label: "Single-Tenant",
    description: "KMS encryption \u00B7 CloudTrail audit \u00B7 OEM-grade security",
  },
  {
    icon: FileCheck,
    label: "ASPICE Compliance",
    description: "Full audit trail \u00B7 ISO 26262 \u00B7 ISO 21434",
  },
  {
    icon: Wrench,
    label: "Tool-Agnostic",
    description: "Word/PDF today \u2192 Cameo / Rhapsody tomorrow",
  },
];

export default function TechStack() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="technology" className="py-24 lg:py-32">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          className="font-display text-4xl sm:text-5xl tracking-display text-text-primary"
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          BUILT ON ENTERPRISE INFRASTRUCTURE
        </motion.h2>

        <div className="mt-12">
          {techItems.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                className={`flex items-center gap-6 py-5 ${
                  i < techItems.length - 1 ? "border-b border-border" : ""
                }`}
                initial={{ opacity: 0, y: 10 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.1 + i * 0.08 }}
              >
                <div className="flex-shrink-0 w-10 h-10 rounded bg-accent-teal/10 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-accent-teal" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:gap-4">
                    <span className="font-mono text-sm font-medium text-text-primary whitespace-nowrap">
                      {item.label}
                    </span>
                    <span className="font-body text-sm text-text-secondary">
                      {item.description}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
