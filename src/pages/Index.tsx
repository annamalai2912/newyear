import Confetti from '@/components/Confetti';
import HeroSection from '@/components/HeroSection';
import FortuneGenerator from '@/components/FortuneGenerator';
import ComplimentGenerator from '@/components/ComplimentGenerator';
import BalloonGame from '@/components/BalloonGame';
import ResolutionSpinner from '@/components/ResolutionSpinner';
import VirtualGiftBox from '@/components/VirtualGiftBox';

import WishesSection from '@/components/YouTubeCartoonTV';
import MessageWall from '@/components/MemoryCapsules';
import FunFacts from '@/components/FunFacts';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-pink/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gold/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-purple/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      </div>

      {/* Confetti */}
      <Confetti />

      {/* Main content */}
      <main className="relative z-10">
        <HeroSection />
        
        <div className="h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
        
        
        
        <ComplimentGenerator />
        
        <div className="h-px bg-gradient-to-r from-transparent via-purple/30 to-transparent" />
        
        <FortuneGenerator />
        
        <div className="h-px bg-gradient-to-r from-transparent via-cyan/30 to-transparent" />
        
        <BalloonGame />
        
        <div className="h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
        
        <VirtualGiftBox />
        
        <div className="h-px bg-gradient-to-r from-transparent via-pink/30 to-transparent" />
        
        
        
        <ResolutionSpinner />
        
        <div className="h-px bg-gradient-to-r from-transparent via-cyan/30 to-transparent" />
        
        <WishesSection />
        
        <div className="h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
        
        <MessageWall />
        
        <div className="h-px bg-gradient-to-r from-transparent via-pink/30 to-transparent" />
        
        <FunFacts />
        
        <Footer />
      </main>
    </div>
  );
};

export default Index;
