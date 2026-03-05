"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import TeamCard from "@/components/ui/TeamCard";

const teamMembers = [
  {
    name: "KARL CLARK",
    title: "Co-Founder & CEO",
    location: "Belleville, MI (Detroit Metro)",
    initials: "KC",
    credentials: [
      "Former Global Manager, Ford Motor Company — 20+ years",
      "Diagnostics Service Products Manager — led 85+ engineers across 5 continents",
      "10 US Patents in connected vehicle technology, OTA updates, and diagnostics",
      "Pioneered Ford\u2019s Feature organization — built the processes Nexus now automates",
      "Inventor: USPTO Application #63/973,930 (filed February 2026)",
    ],
  },
  {
    name: "RASHEEM BARNETT",
    title: "Co-Founder & COO",
    location: "Houston, TX",
    initials: "RB",
    credentials: [
      "18 years automotive experience — OEM and Tier 1 supplier",
      "Chrysler/Stellantis Advanced Placement Program — concurrent M.S. in engineering",
      "Electrical, systems, and quality engineering leadership — Chrysler/Stellantis",
      "Senior Manager, Harman International (Samsung) — validation engineering and regulatory compliance for global OEM customers",
      "Architect of BIG Intelligence\u2019s go-to-market strategy, capital formation, OEM business development, and AI development operations",
    ],
  },
];

export default function TeamSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="team" className="py-24 lg:py-32 bg-bg-secondary/30">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-4xl sm:text-5xl tracking-display text-text-primary">
            THE TEAM
          </h2>
          <p className="font-body text-text-secondary mt-3 text-lg">
            Founded by engineers who built the systems the industry depends on.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {teamMembers.map((member, i) => (
            <TeamCard
              key={member.name}
              name={member.name}
              title={member.title}
              location={member.location}
              initials={member.initials}
              credentials={member.credentials}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
