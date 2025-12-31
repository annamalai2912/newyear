import { useState } from 'react';
import { Heart, RefreshCw, Sparkles } from 'lucide-react';

const compliments = [
  "Your smile can light up an entire galaxy! ✨",
  "You're not just beautiful, you're Azhagi-level beautiful! 💖",
  "If kindness was a person, it would ask YOU for tips! 😊",
  "Your vibe is so positive, even WiFi gets jealous! 📶",
  "You're the reason someone smiles today (probably everyone)! 😄",
  "If awesome was a crime, you'd be serving a life sentence! 🚔",
  "You're like a rainbow – colorful, rare, and makes everyone happy! 🌈",
  "Your personality sparkles brighter than any diamond! 💎",
  "You're the human version of a cup of chai on a rainy day! ☕",
  "NASA called – they found a new star and named it after you! ⭐",
  "You're proof that angels exist on Earth! 👼",
  "Your laugh is basically free therapy for everyone! 😂",
  "You make the world a better place just by existing! 🌍",
  "You're like biryani – absolutely everyone loves you! 🍚",
  "Your friendship is worth more than all the gold in the world! 🏆",
  "You're the main character energy we all aspire to have! 👑",
];

const ComplimentGenerator = () => {
  const [compliment, setCompliment] = useState<string | null>(null);
  const [hearts, setHearts] = useState<number[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const generateCompliment = () => {
    setIsGenerating(true);
    
    // Add floating hearts
    const newHearts = Array.from({ length: 5 }, () => Math.random() * 100);
    setHearts(newHearts);
    setTimeout(() => setHearts([]), 2000);

    // Generate compliment
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * compliments.length);
      setCompliment(compliments[randomIndex]);
      setIsGenerating(false);
    }, 500);
  };

  return (
    <section className="py-20 px-4 relative overflow-hidden">
      {/* Floating hearts */}
      {hearts.map((left, i) => (
        <Heart
          key={i}
          className="absolute text-pink animate-float-up"
          style={{
            left: `${left}%`,
            bottom: '20%',
            animationDelay: `${i * 0.1}s`,
            opacity: 0.8,
          }}
          size={24}
        />
      ))}

      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl text-gradient-party mb-4">
          💝 Compliment Machine
        </h2>
        <p className="text-muted-foreground mb-8">
          Because Azhagi deserves to hear something amazing!
        </p>

        <div className="glass-card p-8 rounded-3xl mb-8 min-h-[120px] flex items-center justify-center">
          {compliment ? (
            <div className="text-xl md:text-2xl text-foreground animate-bounce-in">
              {compliment}
            </div>
          ) : (
            <div className="text-xl text-muted-foreground flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-gold" />
              Click to receive your daily dose of truth!
              <Sparkles className="w-5 h-5 text-gold" />
            </div>
          )}
        </div>

        <button
          onClick={generateCompliment}
          disabled={isGenerating}
          className="px-8 py-4 bg-gradient-to-r from-pink to-purple text-foreground font-bold rounded-full 
                     transform transition-all duration-300 hover:scale-110 disabled:opacity-50 glow-pink"
        >
          <span className="flex items-center gap-2">
            {isGenerating ? (
              <>
                <RefreshCw className="w-5 h-5 animate-spin" />
                Generating love...
              </>
            ) : (
              <>
                <Heart className="w-5 h-5" />
                Get Compliment!
                <Heart className="w-5 h-5" />
              </>
            )}
          </span>
        </button>
      </div>
    </section>
  );
};

export default ComplimentGenerator;
