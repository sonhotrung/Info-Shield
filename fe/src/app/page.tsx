import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/homepage/HeroSection";
import BenefitsSection from "@/components/sections/homepage/BenefitsSection";
import TeamSection from "@/components/sections/homepage/TeamSection";
import NewsSection from "@/components/sections/homepage/NewsSection";
import ParticipateSection from "@/components/sections/homepage/ParticipateSection";
import TestimonialsSection from "@/components/sections/homepage/TestimonialsSection";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-grow">
        <HeroSection />
        <BenefitsSection />
        <TeamSection />
        <NewsSection />
        <ParticipateSection />
        <TestimonialsSection />
      </div>
      <Footer />
    </main>
  );
}
