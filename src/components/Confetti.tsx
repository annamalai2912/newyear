import { useEffect, useState } from 'react';

interface ConfettiPiece {
  id: number;
  left: number;
  delay: number;
  duration: number;
  color: string;
  size: number;
  shape: 'circle' | 'square' | 'star';
}

const colors = [
  'hsl(45 100% 60%)',   // gold
  'hsl(330 80% 65%)',   // pink
  'hsl(180 70% 50%)',   // cyan
  'hsl(270 70% 60%)',   // purple
  'hsl(0 80% 60%)',     // red
  'hsl(120 60% 50%)',   // green
];

const Confetti = () => {
  const [pieces, setPieces] = useState<ConfettiPiece[]>([]);

  useEffect(() => {
    const newPieces: ConfettiPiece[] = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 3 + Math.random() * 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: 8 + Math.random() * 12,
      shape: ['circle', 'square', 'star'][Math.floor(Math.random() * 3)] as 'circle' | 'square' | 'star',
    }));
    setPieces(newPieces);
  }, []);

  const getShape = (shape: string, size: number, color: string) => {
    switch (shape) {
      case 'star':
        return '★';
      case 'circle':
        return (
          <div
            className="rounded-full"
            style={{ width: size, height: size, backgroundColor: color }}
          />
        );
      default:
        return (
          <div
            className="rotate-45"
            style={{ width: size, height: size, backgroundColor: color }}
          />
        );
    }
  };

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-50">
      {pieces.map((piece) => (
        <div
          key={piece.id}
          className="absolute animate-confetti"
          style={{
            left: `${piece.left}%`,
            animationDelay: `${piece.delay}s`,
            animationDuration: `${piece.duration}s`,
            fontSize: piece.shape === 'star' ? `${piece.size}px` : undefined,
            color: piece.color,
          }}
        >
          {piece.shape === 'star' ? '★' : getShape(piece.shape, piece.size, piece.color)}
        </div>
      ))}
    </div>
  );
};

export default Confetti;
