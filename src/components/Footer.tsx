import { Heart, Sparkles } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="py-12 px-4 border-t border-border/30">
      <div className="max-w-4xl mx-auto text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Sparkles className="w-5 h-5 text-gold" />
          <span className="text-xl font-pacifico text-gradient-gold">
            Happy New Year 2026!
          </span>
          <Sparkles className="w-5 h-5 text-gold" />
        </div>
        
        <p className="text-foreground/70 mb-2">
          Made with <Heart className="w-4 h-4 inline text-pink animate-pulse" /> for the amazing
        </p>
        <p className="text-2xl font-pacifico text-gradient-party mb-6">
          Pradhigshaa "Azhagi" 👑
        </p>

        <div className="flex flex-wrap justify-center gap-4 text-2xl">
          <span className="animate-float" style={{ animationDelay: '0s' }}>🎆</span>
          <span className="animate-float" style={{ animationDelay: '0.2s' }}>🎇</span>
          <span className="animate-float" style={{ animationDelay: '0.4s' }}>🥳</span>
          <span className="animate-float" style={{ animationDelay: '0.6s' }}>🍾</span>
          <span className="animate-float" style={{ animationDelay: '0.8s' }}>🎊</span>
          <span className="animate-float" style={{ animationDelay: '1s' }}>🌟</span>
          <span className="animate-float" style={{ animationDelay: '1.2s' }}>💫</span>
        </div>

        <p className="text-sm text-muted-foreground mt-8">
          Wishing you 365 days of happiness, 52 weeks of fun, 12 months of success! 🎉
        </p>
      </div>
    </footer>
  );
};

export default Footer;
