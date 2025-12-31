import { useState, useEffect } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

interface Balloon {
  id: number;
  x: number;
  y: number;
  color: string;
  size: number;
  popped: boolean;
  message: string;
}

const messages = [
  "You're awesome! 🌟",
  "Keep smiling! 😊",
  "You rock! 🎸",
  "Legend! 👑",
  "Superstar! ⭐",
  "Amazing! 🎉",
  "Brilliant! 💎",
  "Fantastic! 🚀",
  "Wonderful! 🌈",
  "Incredible! 🔥",
];

const colors = [
  'from-pink to-pink/70',
  'from-gold to-gold/70',
  'from-cyan to-cyan/70',
  'from-purple to-purple/70',
  'from-red-500 to-red-400',
  'from-green-500 to-green-400',
];

const BalloonGame = () => {
  const [balloons, setBalloons] = useState<Balloon[]>([]);
  const [score, setScore] = useState(0);
  const [showMessage, setShowMessage] = useState<string | null>(null);

  useEffect(() => {
    generateBalloons();
  }, []);

  const generateBalloons = () => {
    const newBalloons: Balloon[] = Array.from({ length: 12 }, (_, i) => ({
      id: i,
      x: (i % 4) * 25 + 5 + Math.random() * 10,
      y: Math.floor(i / 4) * 30 + 10 + Math.random() * 10,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: 60 + Math.random() * 30,
      popped: false,
      message: messages[Math.floor(Math.random() * messages.length)],
    }));
    setBalloons(newBalloons);
    setScore(0);
  };

  const popBalloon = (id: number, message: string) => {
    setBalloons(prev =>
      prev.map(b => (b.id === id ? { ...b, popped: true } : b))
    );
    setScore(prev => prev + 10);
    setShowMessage(message);
    setTimeout(() => setShowMessage(null), 1000);
  };

  const allPopped = balloons.every(b => b.popped);

  return (
    <section className="py-20 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl text-gradient-gold mb-4">
          🎈 Pop the Balloons!
        </h2>
        <p className="text-muted-foreground mb-4">
          Pop all balloons to reveal surprise messages for Pradhishaa!
        </p>

        <div className="flex items-center justify-center gap-8 mb-8">
          <div className="glass-card px-6 py-3 rounded-full">
            <span className="text-gold font-bold text-xl">Score: {score}</span>
          </div>
          <button
            onClick={generateBalloons}
            className="px-6 py-3 bg-gradient-to-r from-cyan to-purple text-foreground font-bold rounded-full 
                       transform transition-all duration-300 hover:scale-105"
          >
            New Game 🔄
          </button>
        </div>

        {/* Message popup */}
        {showMessage && (
          <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50
                          glass-card px-8 py-4 rounded-2xl text-2xl font-bold text-gold animate-bounce-in">
            {showMessage}
          </div>
        )}

        {/* Balloon area */}
        <div className="relative glass-card rounded-3xl p-8 min-h-[400px] overflow-hidden">
          {allPopped ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center animate-bounce-in">
              <div className="text-6xl mb-4">🎉</div>
              <h3 className="text-3xl text-gradient-party font-bold mb-2">
                You're a Balloon Master!
              </h3>
              <p className="text-xl text-foreground">Final Score: {score} 🏆</p>
            </div>
          ) : (
            balloons.map(balloon => (
              !balloon.popped && (
                <button
                  key={balloon.id}
                  onClick={() => popBalloon(balloon.id, balloon.message)}
                  className={`absolute transform -translate-x-1/2 -translate-y-1/2 
                              transition-all duration-200 hover:scale-110 cursor-pointer
                              bg-gradient-to-b ${balloon.color} rounded-full
                              shadow-lg hover:shadow-2xl animate-float`}
                  style={{
                    left: `${balloon.x}%`,
                    top: `${balloon.y}%`,
                    width: balloon.size,
                    height: balloon.size * 1.2,
                    animationDelay: `${balloon.id * 0.2}s`,
                  }}
                >
                  <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-white/40 rounded-full" />
                  <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 
                                  w-0.5 h-8 bg-muted-foreground" />
                </button>
              )
            ))
          )}
        </div>
      </div>
    </section>
  );
};

export default BalloonGame;
