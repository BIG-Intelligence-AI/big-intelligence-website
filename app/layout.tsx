import type { Metadata } from "next";
import { Bebas_Neue, DM_Sans, DM_Mono } from "next/font/google";
import "@/styles/globals.css";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas-neue",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "BIG Intelligence | AI Engineering Intelligence Layer for Automotive",
  description:
    "Nexus intercepts warranty-causing design gaps at the source — before they ship in millions of vehicles. 13 AI agents. 5 engineering squads. One continuous system.",
  keywords: [
    "automotive AI",
    "warranty prevention",
    "V-model automation",
    "software-defined vehicle",
    "MBSE",
    "ISO 26262",
    "ISO 21434",
    "DFMEA",
    "automotive engineering",
  ],
  openGraph: {
    title: "BIG Intelligence | AI Engineering Intelligence Layer for Automotive",
    description:
      "Nexus intercepts warranty-causing design gaps at the source — before they ship in millions of vehicles.",
    url: "https://bigintelligenceai.com",
    siteName: "BIG Intelligence",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "BIG Intelligence | AI Engineering Intelligence Layer for Automotive",
    description:
      "Nexus intercepts warranty-causing design gaps at the source — before they ship in millions of vehicles.",
  },
  icons: {
    icon: "/images/icon.png",
    apple: "/images/icon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${bebasNeue.variable} ${dmSans.variable} ${dmMono.variable}`}
    >
      <body className="font-body bg-bg-primary text-text-primary antialiased">
        {children}
      </body>
    </html>
  );
}
