import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Lightbulb, Image } from 'lucide-react';

const facts = [
  {
    fact: "In 2026, you'll spend approximately 47 hours deciding what to watch on Netflix.",
    emoji: "📺",
  },
  {
    fact: "Scientists predict you'll say 'I'll start from Monday' exactly 52 times this year.",
    emoji: "📅",
  },
  {
    fact: "The average person will take 1,242 selfies but only post 12 of them.",
    emoji: "📸",
  },
  {
    fact: "You'll ask 'what's the WiFi password?' approximately 200 times in 2026.",
    emoji: "📶",
  },
  {
    fact: "Studies show that people who read birthday wishes live 10% happier lives.",
    emoji: "🎂",
  },
  {
    fact: "By December 2026, you'll have perfected the art of looking busy while doing nothing.",
    emoji: "💼",
  },
  {
    fact: "Fun fact: This website was made with 100% friendship and zero embarrassment.",
    emoji: "🤝",
  },
  {
    fact: "In 2026, autocorrect will still not understand you.",
    emoji: "⌨️",
  },
];

const FunFacts = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [memeUrl, setMemeUrl] = useState<string | null>(null);
  const [memeTitle, setMemeTitle] = useState<string>('');

  const nextFact = () => {
    setCurrentIndex((prev) => (prev + 1) % facts.length);
  };

  const prevFact = () => {
    setCurrentIndex((prev) => (prev - 1 + facts.length) % facts.length);
  };

  /* 🔥 FETCH MEME (FREE API) */
  useEffect(() => {
    const fetchMeme = async () => {
      try {
        const res = await fetch('https://meme-api.com/gimme');
        const data = await res.json();

        setMemeUrl(data.url);
        setMemeTitle(data.title || 'Certified Internet Humor');
      } catch (err) {
        setMemeUrl(null);
        setMemeTitle('');
      }
    };

    fetchMeme();
  }, [currentIndex]);

  return (
    <section className="py-20 px-4">
      <div className="max-w-3xl mx-auto text-center">

        <h2 className="text-4xl md:text-5xl text-gradient-party mb-4">
          💡 Fun Facts for 2026
        </h2>

        <p className="text-muted-foreground mb-8">
          Totally real and absolutely scientific facts*
        </p>

        <div className="relative">

          {/* Navigation buttons */}
          <button
            onClick={prevFact}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12
                       w-12 h-12 rounded-full glass-card flex items-center justify-center
                       transform transition-all duration-300 hover:scale-110 z-10"
          >
            <ChevronLeft className="w-6 h-6 text-gold" />
          </button>

          <button
            onClick={nextFact}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12
                       w-12 h-12 rounded-full glass-card flex items-center justify-center
                       transform transition-all duration-300 hover:scale-110 z-10"
          >
            <ChevronRight className="w-6 h-6 text-gold" />
          </button>

          {/* Fact card */}
          <div className="glass-card p-8 md:p-12 rounded-3xl mx-8">

            <div
              className="text-6xl mb-6 animate-bounce-in"
              key={currentIndex}
            >
              {facts[currentIndex].emoji}
            </div>

            <div className="flex items-start gap-3 justify-center mb-8">
              <Lightbulb className="w-6 h-6 text-gold flex-shrink-0 mt-1" />
              <p
                className="text-xl md:text-2xl text-foreground animate-bounce-in"
                key={`text-${currentIndex}`}
              >
                {facts[currentIndex].fact}
              </p>
            </div>

            {/* 🖼 MEME SECTION */}
            {memeUrl && (
              <div className="mt-6 animate-fade-in">
                <div className="flex items-center justify-center gap-2 mb-2 text-muted-foreground text-sm">
                  <Image className="w-4 h-4" />
                  <span>Internet-approved meme</span>
                </div>

                <img
                  src={memeUrl}
                  alt="fun meme"
                  className="rounded-2xl max-h-[320px] mx-auto object-contain
                             shadow-lg"
                />

                {memeTitle && (
                  <p className="text-xs text-muted-foreground mt-2 italic">
                    {memeTitle}
                  </p>
                )}
              </div>
            )}

          </div>

          {/* Dots indicator */}
          <div className="flex justify-center gap-2 mt-6">
            {facts.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'w-8 bg-gold'
                    : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                }`}
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default FunFacts;
