import { useState } from 'react';
import { Heart, Zap } from 'lucide-react';

const FriendshipMeter = () => {
  const [meterValue, setMeterValue] = useState(0);
  const [isCharging, setIsCharging] = useState(false);
  const [message, setMessage] = useState('');

  const messages = [
    { threshold: 20, text: "Warming up... 🌡️" },
    { threshold: 40, text: "Getting stronger! 💪" },
    { threshold: 60, text: "Best friends alert! 🎉" },
    { threshold: 80, text: "Friendship goals! 🏆" },
    { threshold: 100, text: "LEGENDARY BOND! 👑✨" },
  ];

  const chargeMeter = () => {
    if (isCharging) return;
    setIsCharging(true);
    setMeterValue(0);
    setMessage('');

    let current = 0;
    const interval = setInterval(() => {
      current += Math.random() * 15 + 5;
      if (current >= 100) {
        current = 100;
        clearInterval(interval);
        setIsCharging(false);
      }
      setMeterValue(Math.min(current, 100));
      
      const currentMessage = messages.find(m => current <= m.threshold);
      if (currentMessage) {
        setMessage(currentMessage.text);
      }
    }, 100);
  };

  const getColor = () => {
    if (meterValue < 30) return 'from-cyan to-blue-500';
    if (meterValue < 60) return 'from-green-400 to-cyan';
    if (meterValue < 80) return 'from-gold to-orange-500';
    return 'from-pink to-purple';
  };

  return (
    <section className="py-20 px-4">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl text-gradient-party mb-4">
          💕 Friendship Meter
        </h2>
        <p className="text-muted-foreground mb-8">
          How strong is the friendship with Azhagi? Let's find out!
        </p>

        {/* Meter display */}
        <div className="glass-card p-8 rounded-3xl mb-8">
          {/* Hearts animation */}
          <div className="flex justify-center gap-2 mb-6">
            {[...Array(5)].map((_, i) => (
              <Heart
                key={i}
                className={`w-8 h-8 transition-all duration-300 ${
                  meterValue >= (i + 1) * 20
                    ? 'text-pink fill-pink scale-110'
                    : 'text-muted-foreground'
                }`}
              />
            ))}
          </div>

          {/* Progress bar */}
          <div className="relative h-8 bg-muted rounded-full overflow-hidden mb-4">
            <div
              className={`absolute inset-y-0 left-0 bg-gradient-to-r ${getColor()} 
                          transition-all duration-300 rounded-full flex items-center justify-end pr-2`}
              style={{ width: `${meterValue}%` }}
            >
              {meterValue > 10 && (
                <Zap className="w-5 h-5 text-background animate-pulse" />
              )}
            </div>
          </div>

          {/* Percentage */}
          <div className="text-4xl font-bold text-gradient-gold mb-2">
            {Math.round(meterValue)}%
          </div>

          {/* Message */}
          {message && (
            <div className="text-xl text-foreground animate-bounce-in">
              {message}
            </div>
          )}
        </div>

        <button
          onClick={chargeMeter}
          disabled={isCharging}
          className="px-8 py-4 bg-gradient-to-r from-pink to-gold text-background font-bold rounded-full 
                     transform transition-all duration-300 hover:scale-110 disabled:opacity-50 glow-gold"
        >
          {isCharging ? (
            <span className="flex items-center gap-2">
              <Zap className="w-5 h-5 animate-pulse" />
              Measuring...
            </span>
          ) : (
            <span className="flex items-center gap-2">
              <Heart className="w-5 h-5" />
              Test Friendship Power!
              <Heart className="w-5 h-5" />
            </span>
          )}
        </button>
      </div>
    </section>
  );
};

export default FriendshipMeter;
