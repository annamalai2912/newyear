import { useState } from 'react';
import { Gift, Sparkles, X } from 'lucide-react';

const gifts = [
  { emoji: "🎁", name: "Mystery Box", message: "May 2026 bring you unexpected surprises!" },
  { emoji: "💰", name: "Prosperity Coin", message: "Wealth and success are coming your way!" },
  { emoji: "🌸", name: "Cherry Blossom", message: "New beginnings and beautiful moments await!" },
  { emoji: "🦋", name: "Golden Butterfly", message: "Transformation and growth in 2026!" },
  { emoji: "🌟", name: "Wishing Star", message: "All your wishes will come true!" },
  { emoji: "🍀", name: "Lucky Clover", message: "Luck will follow you everywhere!" },
  { emoji: "💎", name: "Diamond Heart", message: "Precious moments with loved ones!" },
  { emoji: "🎭", name: "Joy Mask", message: "Endless laughter and entertainment!" },
  { emoji: "📚", name: "Wisdom Book", message: "Knowledge and wisdom will guide you!" },
  { emoji: "🎵", name: "Melody Note", message: "Your life will be filled with music!" },
  { emoji: "🏆", name: "Trophy of Dreams", message: "Achievement unlocked: Being Amazing!" },
  { emoji: "🌈", name: "Rainbow Bridge", message: "Colors of happiness in every day!" },
];

const VirtualGiftBox = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedGift, setSelectedGift] = useState<typeof gifts[0] | null>(null);
  const [collectedGifts, setCollectedGifts] = useState<typeof gifts>([]);

  const openGift = () => {
    setIsOpen(true);
    const availableGifts = gifts.filter(g => !collectedGifts.includes(g));
    if (availableGifts.length > 0) {
      const randomGift = availableGifts[Math.floor(Math.random() * availableGifts.length)];
      setSelectedGift(randomGift);
      setCollectedGifts(prev => [...prev, randomGift]);
    }
  };

  const closeGift = () => {
    setIsOpen(false);
    setSelectedGift(null);
  };

  const resetGifts = () => {
    setCollectedGifts([]);
    setIsOpen(false);
    setSelectedGift(null);
  };

  return (
    <section className="py-20 px-4">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl text-gradient-gold mb-4">
          🎁 Virtual Gift Box
        </h2>
        <p className="text-muted-foreground mb-8">
          Open gifts and collect blessings for Azhagi in 2026!
        </p>

        {/* Gift box */}
        <div className="relative mb-8">
          {!isOpen ? (
            <button
              onClick={openGift}
              disabled={collectedGifts.length >= gifts.length}
              className="relative group"
            >
              <div className="text-9xl transform transition-all duration-300 group-hover:scale-110 
                              group-hover:animate-wiggle cursor-pointer">
                🎁
              </div>
              {collectedGifts.length >= gifts.length && (
                <div className="absolute inset-0 flex items-center justify-center bg-background/80 rounded-2xl">
                  <span className="text-gold font-bold">All gifts collected! 🎉</span>
                </div>
              )}
              <div className="absolute -top-2 -right-2 bg-pink text-white text-sm font-bold 
                              px-3 py-1 rounded-full animate-pulse">
                {gifts.length - collectedGifts.length} left
              </div>
            </button>
          ) : (
            <div className="glass-card p-8 rounded-3xl animate-bounce-in relative">
              <button
                onClick={closeGift}
                className="absolute top-4 right-4 text-muted-foreground hover:text-foreground"
              >
                <X className="w-6 h-6" />
              </button>
              {selectedGift && (
                <>
                  <div className="text-8xl mb-4 animate-bounce-in">{selectedGift.emoji}</div>
                  <h3 className="text-2xl font-bold text-gold mb-2">{selectedGift.name}</h3>
                  <p className="text-lg text-foreground">{selectedGift.message}</p>
                  <button
                    onClick={closeGift}
                    className="mt-6 px-6 py-2 bg-gradient-to-r from-gold to-pink text-background 
                               font-bold rounded-full transform transition-all hover:scale-105"
                  >
                    Open Another Gift!
                  </button>
                </>
              )}
            </div>
          )}
        </div>

        {/* Collected gifts */}
        {collectedGifts.length > 0 && (
          <div className="glass-card p-6 rounded-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-gold" />
                Collected Gifts ({collectedGifts.length}/{gifts.length})
              </h3>
              <button
                onClick={resetGifts}
                className="text-sm text-muted-foreground hover:text-foreground"
              >
                Reset
              </button>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              {collectedGifts.map((gift, index) => (
                <div
                  key={index}
                  className="text-3xl transform hover:scale-125 transition-all cursor-pointer"
                  title={gift.name}
                >
                  {gift.emoji}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default VirtualGiftBox;
