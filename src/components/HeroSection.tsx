import { useState, useRef } from 'react';
import {
  Sparkles,
  PartyPopper,
  Heart,
  Star,
  Music,
  Play,
  Pause,
  Square
} from 'lucide-react';

const HeroSection = () => {
  const [showFirework, setShowFirework] = useState(false);
  const [showPlayer, setShowPlayer] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.7);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  const triggerMagic = () => {
    setShowFirework(true);
    setShowPlayer(true);

    setTimeout(() => setShowFirework(false), 1000);

    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.volume = volume;
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  const stopMusic = () => {
    if (!audioRef.current) return;
    audioRef.current.pause();
    audioRef.current.currentTime = 0;
    setIsPlaying(false);
  };

  return (
    <section className="min-h-screen flex flex-col items-center justify-center relative px-4 py-20 overflow-hidden">

      {/* Floating Emojis */}
      <div className="absolute top-20 left-10 text-4xl animate-float">🎈</div>
      <div className="absolute top-40 right-20 text-4xl animate-float">🎉</div>
      <div className="absolute bottom-40 left-20 text-4xl animate-float">🌟</div>
      <div className="absolute bottom-20 right-10 text-4xl animate-float">🎊</div>

      {/* Main Content */}
      <div className="text-center z-10 max-w-4xl">

        <div className="flex items-center justify-center gap-4 mb-6">
          <Sparkles className="w-8 h-8 text-gold animate-pulse" />
          <span className="text-gold tracking-widest uppercase">
            Happy New Year 2026
          </span>
          <Sparkles className="w-8 h-8 text-gold animate-pulse" />
        </div>

        <h1 className="text-6xl md:text-8xl lg:text-9xl mb-4 text-gradient-gold glow-text animate-bounce-in">
          Pradhigshaa
        </h1>

        <div className="mb-6">
          <span className="text-2xl md:text-3xl text-pink font-pacifico animate-wiggle">
            aka "Azhagiiii" 💖
          </span>
        </div>

        <p className="text-xl md:text-2xl text-foreground/80 mb-10">
          A year full of
          <span className="text-pink font-semibold"> laughter</span>,
          <span className="text-gold font-semibold"> success</span> &
          <span className="text-cyan font-semibold"> magic</span> ✨
        </p>

        {/* MAGIC BUTTON */}
        {/* CTA SECTION */}
<div className="mt-14 mb-16 flex justify-center">
  <button
    onClick={triggerMagic}
    className="relative group
               w-[320px] md:w-[380px]
               h-[76px]
               rounded-full
               bg-gradient-to-r from-gold via-pink to-purple
               text-background font-semibold text-xl
               shadow-[0_15px_40px_rgba(255,180,120,0.35)]
               overflow-hidden
               transition-shadow duration-300
               hover:shadow-[0_25px_60px_rgba(255,180,120,0.55)]
               active:translate-y-[1px]"
  >
    {/* soft glow */}
    <span
      className="pointer-events-none absolute inset-0
                 opacity-0 group-hover:opacity-100
                 bg-gradient-to-r from-gold via-pink to-purple
                 transition-opacity duration-300"
    />

    {/* content */}
    <span className="relative z-10 flex items-center justify-center gap-4">
      <PartyPopper className="w-7 h-7" />
      <span className="tracking-wide">
        {isPlaying ? 'Pause the Magic' : 'Click for Magic'}
      </span>
      <Music className="w-7 h-7" />
    </span>

    {/* firework overlay */}
    {showFirework && (
      <span
        className="pointer-events-none absolute inset-0
                   rounded-full bg-white/40 animate-firework"
      />
    )}
  </button>
</div>

        {/* STATS */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
          {[
            { icon: Heart, label: 'Love', value: '∞', color: 'text-pink' },
            { icon: Star, label: 'Dreams', value: '1000+', color: 'text-gold' },
            { icon: Sparkles, label: 'Smiles', value: '365', color: 'text-cyan' },
            { icon: PartyPopper, label: 'Adventures', value: '2026', color: 'text-purple' }
          ].map((stat, i) => (
            <div
              key={stat.label}
              className="glass-card p-4 rounded-2xl hover:scale-105 transition animate-bounce-in"
              style={{ animationDelay: `${i * 0.1 + 0.5}s` }}
            >
              <stat.icon className={`w-8 h-8 ${stat.color} mx-auto mb-2`} />
              <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* 🎵 MUSIC PLAYER */}
      {showPlayer && (
        <div className="fixed bottom-6 right-6 z-50 w-80 max-w-[90vw]
                        glass-card rounded-3xl p-5 shadow-xl
                        animate-slide-up backdrop-blur-xl">

          {/* Header */}
          <div className="flex items-center gap-4 mb-4">

            {/* Rotating Disk */}
            <div className="relative w-14 h-14">
              <div
                className={`w-full h-full rounded-full
                            bg-gradient-to-br from-gray-800 via-gray-900 to-black
                            border-4 border-pink/60
                            ${isPlaying ? 'animate-spin-slow' : ''}`}
              />
              <div className="absolute inset-0 m-auto w-4 h-4 rounded-full
                              bg-gradient-to-r from-gold to-pink" />
            </div>

            <div className="flex-1">
              <p className="text-sm font-semibold">New Year Magic ✨</p>
              <p className="text-xs text-muted-foreground">
                Playing something special 💖
              </p>
            </div>

            {/* Equalizer */}
            <div className="flex gap-1 items-end h-6">
              {[1, 2, 3].map(i => (
                <span
                  key={i}
                  className={`w-1 rounded-full bg-pink
                    ${isPlaying ? 'animate-eq' : 'h-2 opacity-40'}`}
                  style={{ animationDelay: `${i * 0.15}s` }}
                />
              ))}
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-6 mb-4">
            <button onClick={stopMusic} className="p-2 rounded-full hover:bg-white/10">
              <Square />
            </button>

            <button
              onClick={triggerMagic}
              className="p-4 rounded-full bg-gradient-to-r from-gold to-pink
                         text-background hover:scale-110 transition shadow-lg"
            >
              {isPlaying ? <Pause /> : <Play />}
            </button>

            <button
              onClick={() => setShowPlayer(false)}
              className="p-2 rounded-full hover:bg-white/10"
            >
              ✖
            </button>
          </div>

          {/* Volume */}
          <div className="flex items-center gap-3">
            <Music className="w-4 h-4 opacity-70" />
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              onChange={(e) => {
                const v = Number(e.target.value);
                setVolume(v);
                if (audioRef.current) audioRef.current.volume = v;
              }}
              className="w-full accent-pink"
            />
          </div>
        </div>
      )}

      {/* AUDIO */}
      <audio ref={audioRef} loop>
        <source src="/music/newyear.mp3" type="audio/mpeg" />
      </audio>

    </section>
  );
};

export default HeroSection;
