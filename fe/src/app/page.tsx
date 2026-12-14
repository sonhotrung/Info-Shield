import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/homepage/HeroSection";
import BenefitsSection from "@/components/sections/homepage/BenefitsSection";
import CheckAiSection from "@/components/sections/homepage/CheckAiSection";
import NewsSection from "@/components/sections/homepage/NewsSection";
import MediaSection from "@/components/sections/homepage/MediaSection";
import ParticipateSection from "@/components/sections/homepage/ParticipateSection";
import TestimonialsSection from "@/components/sections/homepage/TestimonialsSection";
import ContactSection from "@/components/sections/homepage/ContactSection";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-grow">
        <HeroSection />
        <BenefitsSection />
        <CheckAiSection />
        <NewsSection />
        <MediaSection />
        <ParticipateSection />
        <TestimonialsSection />
        <ContactSection />
      </div>
      <Footer />
    </main>
  );
}
