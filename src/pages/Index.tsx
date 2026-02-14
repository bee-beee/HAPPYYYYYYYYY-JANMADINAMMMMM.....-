import ParticleBackground from "@/components/ParticleBackground";
import HeroSection from "@/components/HeroSection";
import PhotoTimeline from "@/components/PhotoTimeline";


import WishesSection from "@/components/WishesSection";
import FooterSection from "@/components/FooterSection";

const Index = () => {
  return (
    <div className="relative min-h-screen bg-background">
      <ParticleBackground />
      <div className="relative z-10">
        <HeroSection />
        <PhotoTimeline />
        
        <WishesSection />
        <FooterSection />
      </div>
    </div>
  );
};

export default Index;
