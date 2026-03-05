"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import TractionCard from "@/components/ui/TractionCard";

const milestones = [
  {
    title: "Nexus Architecture Designed",
    description: "13-agent system \u00B7 5 squads \u00B7 agent mandates confirmed",
  },
  {
    title: "Master Orchestrator Designed",
    description: "LangGraph DAG \u00B7 MongoDB Blackboard pattern \u00B7 AWS Bedrock \u00B7 orchestration logic confirmed",
  },
  {
    title: "2 Agents Demo-Ready",
    description: "Coherence Score Agent \u00B7 DFMEA Agent \u00B7 additional agents in active development",
  },
  {
    title: "AWS Infrastructure Deployed",
    description: "Lambda \u00B7 API Gateway \u00B7 Bedrock \u00B7 SSM Parameter Store",
  },
  {
    title: "USPTO Provisional Filed",
    description: "#63/973,930 — February 2026",
  },
  {
    title: "UGP MVP Production-Ready",
    description: "Android v1.0.0 \u00B7 AWS IoT Core deployed",
  },
];

export default function TractionGrid() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 lg:py-32">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          className="font-display text-4xl sm:text-5xl tracking-display text-text-primary"
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          TRACTION
        </motion.h2>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {milestones.map((milestone, i) => (
            <TractionCard
              key={milestone.title}
              title={milestone.title}
              description={milestone.description}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
