import { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Nexus | BIG Intelligence",
  description:
    "Nexus is the AI engineering intelligence layer for automotive — 13 specialized AI agents automating the left side of the V-model.",
};

export default function NexusPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen flex items-center justify-center pt-16">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h1 className="font-display text-5xl sm:text-6xl tracking-display text-text-primary">
            NEXUS
          </h1>
          <p className="font-display text-2xl tracking-display text-accent-teal mt-2">
            AI ENGINEERING INTELLIGENCE LAYER
          </p>
          <p className="mt-6 text-text-secondary leading-relaxed">
            13 specialized AI agents. 5 engineering squads. One continuous system
            that automates the left side of the V-model — intercepting warranty-causing
            design gaps before a single line of code is written.
          </p>
          <p className="mt-4 text-text-secondary leading-relaxed">
            Detailed platform documentation is coming soon. For early access
            or a technical walkthrough, reach out directly.
          </p>
          <div className="mt-8 flex flex-wrap gap-4 justify-center">
            <Button variant="primary" href="/#nexus">
              Platform Overview →
            </Button>
            <Button variant="secondary" href="/#contact">
              Request Early Access
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
