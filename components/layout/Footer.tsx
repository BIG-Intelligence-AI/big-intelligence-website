import Image from "next/image";

const navLinks = [
  { label: "Nexus", href: "#nexus" },
  { label: "Team", href: "#team" },
  { label: "Contact", href: "#contact" },
  { label: "LinkedIn", href: "https://linkedin.com/company/bigintelligenceai" },
];

export default function Footer() {
  return (
    <footer className="border-t border-border bg-bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <Image
              src="/images/logo-white.png"
              alt="BIG Intelligence"
              width={140}
              height={36}
              className="h-8 w-auto"
            />
            <p className="font-mono text-sm text-text-dim mt-3">
              Engineering Defined.
            </p>
          </div>

          {/* Nav Links */}
          <div className="flex flex-wrap gap-6">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-body text-sm text-text-secondary hover:text-text-primary transition-colors"
                {...(link.href.startsWith("http")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Contact Info */}
          <div className="space-y-2">
            <a
              href="mailto:inquire@BigIntelligenceAI.com"
              className="font-mono text-sm text-text-secondary hover:text-accent-teal transition-colors block"
            >
              inquire@BigIntelligenceAI.com
            </a>
            <p className="font-mono text-sm text-text-secondary">
              (313) 570-2176
            </p>
            <p className="font-mono text-xs text-text-dim">
              Detroit Metro + Houston, TX
            </p>
          </div>
        </div>

        {/* Legal */}
        <div className="mt-10 pt-6 border-t border-border">
          <p className="font-body text-xs text-text-dim">
            &copy; 2026 BIG Intelligence. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
