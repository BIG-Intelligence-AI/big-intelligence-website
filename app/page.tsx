import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import NexusOverview from "@/components/sections/NexusOverview";
import DFMEACallout from "@/components/sections/DFMEACallout";
import ConvictionStatement from "@/components/sections/ConvictionStatement";
import ProofSection from "@/components/sections/ProofSection";
import TractionGrid from "@/components/sections/TractionGrid";
import TeamSection from "@/components/sections/TeamSection";
import TechStack from "@/components/sections/TechStack";
import ContactCTA from "@/components/sections/ContactCTA";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <NexusOverview />
        <DFMEACallout />
        <ConvictionStatement />
        <ProofSection />
        <TractionGrid />
        <TeamSection />
        <TechStack />
        <ContactCTA />
      </main>
      <Footer />
    </>
  );
}
