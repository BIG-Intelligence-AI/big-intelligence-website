import { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { ArrowRight, Mail, Phone, MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact | BIG Intelligence",
  description:
    "Get in touch with BIG Intelligence — OEM partnerships, Tier 1 supplier partnerships, and general inquiries.",
};

const intents = [
  {
    title: "OEM Partnership",
    description: "Nexus pilot program \u00B7 mandate your supply chain \u00B7 early access",
    icon: ArrowRight,
  },
  {
    title: "Tier 1 / Supplier Partnership",
    description: "DFMEA pilot \u00B7 no full platform adoption required",
    icon: ArrowRight,
  },
  {
    title: "General Inquiry",
    description: "Engineering, press, or BD conversations",
    icon: ArrowRight,
  },
];

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-5xl sm:text-6xl tracking-display text-text-primary">
            GET IN TOUCH
          </h1>
          <p className="mt-4 text-lg text-text-secondary max-w-2xl">
            We&apos;re actively engaging OEM partners, Tier 1 suppliers, and investors.
            If you&apos;re building for the SDV era, let&apos;s talk.
          </p>

          {/* Intent Cards */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4">
            {intents.map((intent) => (
              <a
                key={intent.title}
                href="mailto:inquire@BigIntelligenceAI.com"
                className="bg-bg-secondary border border-border rounded-lg p-6 hover:border-accent-teal/40 transition-colors duration-300 group"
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
              </a>
            ))}
          </div>

          {/* Direct Contact */}
          <div className="mt-16 border-t border-border pt-10">
            <h2 className="font-display text-2xl tracking-display text-text-primary">
              DIRECT CONTACT
            </h2>
            <div className="mt-6 space-y-4">
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-accent-teal" />
                <a
                  href="mailto:inquire@BigIntelligenceAI.com"
                  className="font-mono text-sm text-text-secondary hover:text-accent-teal transition-colors"
                >
                  inquire@BigIntelligenceAI.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-accent-teal" />
                <span className="font-mono text-sm text-text-secondary">
                  (313) 570-2176
                </span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-accent-teal" />
                <span className="font-mono text-sm text-text-secondary">
                  Detroit Metro + Houston, TX
                </span>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
