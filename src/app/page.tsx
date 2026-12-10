import { Navbar } from "@/components/Navbar";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";
import { HeroSection } from "@/components/HeroSection";
import { CapabilitiesSection } from "@/components/CapabilitiesSection";
import { SelectedWorkSection } from "@/components/SelectedWorkSection";
import { FounderSection } from "@/components/FounderSection";
import { ContactFooter } from "@/components/ContactFooter";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#04060A] text-white">
      <ScrollProgressBar />
      <Navbar />
      <HeroSection />
      <CapabilitiesSection />
      <SelectedWorkSection />
      <FounderSection />
      <ContactFooter />
    </main>
  );
}
