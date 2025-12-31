import { useState } from 'react';
import { Sparkles, RefreshCw } from 'lucide-react';

const fortunes = [
  "2026 will bring you unexpected pizza deliveries from admirers! 🍕",
  "You will become a meme legend this year! Your face = internet gold 😎",
  "A mysterious stranger will compliment your dance moves at 3 AM 💃",
  "You'll find money in old jacket pockets... total: ₹47 and a candy wrapper 🍬",
  "Your WiFi will always be strong, even in elevators! 📶",
  "A parrot will predict your lottery numbers (accuracy: questionable) 🦜",
  "You'll master the art of sleeping with eyes open in meetings 😴",
  "Free samples at supermarkets will sustain you for weeks 🛒",
  "Your selfie game will reach legendary status! 📸",
  "You'll finally remember where you put your keys... sometimes 🔑",
  "A street dog will choose you as their favorite human 🐕",
  "Your chai will always be the perfect temperature ☕",
  "You'll successfully avoid all awkward conversations... maybe 🤫",
  "Your biryani portions will mysteriously get bigger 🍚",
  "You'll become the office/college meme curator extraordinaire 💼",
  "Auto drivers will give YOU a discount this year! 🛺",
  "Your Instagram game will be absolutely unmatched! 📱",
  "Every photo you take will be main character energy! 👑",
];

const FortuneGenerator = () => {
  const [fortune, setFortune] = useState<string | null>(null);
  const [isSpinning, setIsSpinning] = useState(false);

  const generateFortune = () => {
    setIsSpinning(true);
    
    let count = 0;
    const interval = setInterval(() => {
      setFortune(fortunes[Math.floor(Math.random() * fortunes.length)]);
      count++;
      if (count >= 10) {
        clearInterval(interval);
        setIsSpinning(false);
      }
    }, 100);
  };

  return (
    <section className="py-20 px-4">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl text-gradient-party mb-4">
          🔮 2026 Fortune Teller
        </h2>
        <p className="text-muted-foreground mb-8">
          Discover what hilarious destiny awaits Azhagi this year!
        </p>

        <div className="glass-card p-8 rounded-3xl mb-8">
          {fortune ? (
            <div className={`text-xl md:text-2xl text-foreground ${isSpinning ? 'animate-wiggle' : 'animate-bounce-in'}`}>
              {fortune}
            </div>
          ) : (
            <div className="text-xl text-muted-foreground">
              ✨ Click the button to reveal your fortune! ✨
            </div>
          )}
        </div>

        <button
          onClick={generateFortune}
          disabled={isSpinning}
          className="group relative px-8 py-4 bg-gradient-to-r from-purple to-pink text-foreground font-bold rounded-full 
                     transform transition-all duration-300 hover:scale-110 disabled:opacity-50 glow-pink"
        >
          <span className="flex items-center gap-2">
            {isSpinning ? (
              <>
                <RefreshCw className="w-5 h-5 animate-spin" />
                Reading the stars...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                Get Your Fortune!
                <Sparkles className="w-5 h-5" />
              </>
            )}
          </span>
        </button>
      </div>
    </section>
  );
};

export default FortuneGenerator;
