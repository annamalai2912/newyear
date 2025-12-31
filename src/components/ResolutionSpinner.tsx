import { useState } from 'react';
import { RotateCw } from 'lucide-react';

const resolutions = [
  { text: "Learn to cook biryani like a pro 🍚", emoji: "👨‍🍳" },
  { text: "Finally organize that messy drawer 📦", emoji: "🗄️" },
  { text: "Master the art of 5-minute naps 😴", emoji: "💤" },
  { text: "Become a plant parent (keep one alive) 🌱", emoji: "🪴" },
  { text: "Perfect your coffee order vocabulary ☕", emoji: "🎓" },
  { text: "Learn to say 'no' to extra work 🙅", emoji: "💪" },
  { text: "Finally watch that show everyone talks about 📺", emoji: "🍿" },
  { text: "Take more selfies in good lighting 📸", emoji: "✨" },
  { text: "Learn a TikTok dance (any one!) 💃", emoji: "🕺" },
  { text: "Master the 'I'm fine' smile for Mondays 😬", emoji: "😁" },
  { text: "Actually use that gym membership 🏋️", emoji: "💦" },
  { text: "Learn to fold fitted sheets perfectly 🛏️", emoji: "🧺" },
];

const ResolutionSpinner = () => {
  const [spinning, setSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [selectedResolution, setSelectedResolution] = useState<typeof resolutions[0] | null>(null);

  const spin = () => {
    if (spinning) return;
    
    setSpinning(true);
    setSelectedResolution(null);
    
    const newRotation = rotation + 1800 + Math.random() * 720;
    setRotation(newRotation);
    
    setTimeout(() => {
      const index = Math.floor(Math.random() * resolutions.length);
      setSelectedResolution(resolutions[index]);
      setSpinning(false);
    }, 3000);
  };

  return (
    <section className="py-20 px-4">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl text-gradient-party mb-4">
          🎯 Resolution Spinner
        </h2>
        <p className="text-muted-foreground mb-8">
          Can't decide on a New Year resolution? Let fate decide for Pradhishaa!
        </p>

        {/* Spinner */}
        <div className="relative w-64 h-64 mx-auto mb-8">
          {/* Pointer */}
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-2 z-10
                          w-0 h-0 border-l-[15px] border-r-[15px] border-t-[25px] 
                          border-l-transparent border-r-transparent border-t-gold" />
          
          {/* Wheel */}
          <div
            className="w-full h-full rounded-full bg-gradient-to-br from-card via-muted to-card 
                       border-4 border-gold shadow-2xl glow-gold flex items-center justify-center
                       transition-transform duration-[3000ms] ease-out"
            style={{ transform: `rotate(${rotation}deg)` }}
          >
            {/* Wheel segments */}
            {[...Array(12)].map((_, i) => (
              <div
                key={i}
                className="absolute w-full h-full"
                style={{ transform: `rotate(${i * 30}deg)` }}
              >
                <div className="absolute top-0 left-1/2 w-0.5 h-1/2 bg-gold/30" />
                <div className="absolute top-4 left-1/2 transform -translate-x-1/2 text-2xl">
                  {resolutions[i]?.emoji}
                </div>
              </div>
            ))}
            
            {/* Center button */}
            <button
              onClick={spin}
              disabled={spinning}
              className="w-20 h-20 rounded-full bg-gradient-to-br from-gold to-pink 
                         flex items-center justify-center shadow-lg
                         transform transition-all duration-300 hover:scale-110
                         disabled:opacity-50 z-20"
            >
              <RotateCw className={`w-8 h-8 text-background ${spinning ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>

        {/* Result */}
        {selectedResolution && (
          <div className="glass-card p-6 rounded-2xl animate-bounce-in max-w-md mx-auto">
            <div className="text-4xl mb-4">{selectedResolution.emoji}</div>
            <p className="text-xl text-foreground font-medium">
              {selectedResolution.text}
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              Your 2026 resolution has been chosen! ✨
            </p>
          </div>
        )}

        <button
          onClick={spin}
          disabled={spinning}
          className="mt-8 px-8 py-4 bg-gradient-to-r from-gold to-cyan text-background font-bold rounded-full 
                     transform transition-all duration-300 hover:scale-110 disabled:opacity-50 glow-gold"
        >
          {spinning ? 'Spinning... 🌀' : 'Spin the Wheel! 🎡'}
        </button>
      </div>
    </section>
  );
};

export default ResolutionSpinner;
